import os
import uuid
import logging
import re
from typing import Dict, List, Tuple, Optional
from sqlalchemy.orm import Session
from dotenv import load_dotenv

from app.database import SessionLocal
from app.data.profile import PROFILE_DATA, get_profile_context_str
from app.agent.tools import (
    save_client_inquiry,
    book_appointment_request,
    trigger_job_search,
    list_recent_inquiries,
    get_proposal,
    send_whatsapp_message
)
from app.agent.retrieval import retrieve_relevant_chunks
from app.agent.persona import build_system_prompt, SUJI_PERSONA

# Load environment variables from .env file
load_dotenv()

logger = logging.getLogger("sujis_world.agent")

# In-memory session store for conversation histories
CONVERSATION_STORE: Dict[str, List[Dict[str, str]]] = {}

def get_llm():
    """Dynamically initialize OpenAI or Anthropic Chat Model based on available environment variables."""
    openai_key = os.getenv("OPENAI_API_KEY", "").strip()
    anthropic_key = os.getenv("ANTHROPIC_API_KEY", "").strip()

    if openai_key and openai_key != "your_openai_api_key_here":
        try:
            from langchain_openai import ChatOpenAI
            logger.info("Initializing ChatOpenAI (gpt-4o-mini)...")
            return ChatOpenAI(model="gpt-4o-mini", temperature=0.7, api_key=openai_key)
        except Exception as e:
            logger.warning(f"Could not initialize ChatOpenAI: {e}")

    if anthropic_key and anthropic_key != "your_anthropic_api_key_here":
        try:
            from langchain_anthropic import ChatAnthropic
            logger.info("Initializing ChatAnthropic (claude-3-5-haiku-20241022)...")
            return ChatAnthropic(model="claude-3-5-haiku-20241022", temperature=0.7, api_key=anthropic_key)
        except Exception as e:
            logger.warning(f"Could not initialize ChatAnthropic: {e}")

    logger.info("No active LLM API key detected. Using fallback conversational mode.")
    return None

def fallback_conversational_response(user_msg: str, history: List[Dict[str, str]], is_admin_context: bool = False) -> str:
    """
    Safe degraded mode when the configured LLM is unavailable.
    Answers deterministic portfolio questions only. Never claims a form or
    appointment was saved unless the real tool was executed successfully.
    """
    msg_lower = user_msg.lower()

    if is_admin_context:
        return (
            "The AI provider is currently unavailable, so admin commands are disabled. "
            "No action was executed. Please retry when the assistant is online."
        )

    if any(term in msg_lower for term in ["search for job", "trigger job", "list proposal", "send whatsapp", "wa.me"]):
        return (
            "I'm the public portfolio assistant and cannot perform private admin actions. "
            "No administrative action was executed."
        )

    if any(term in msg_lower for term in ["project", "portfolio", "work", "soulcare", "aiec", "habitflow", "careeros", "resumeroast"]):
        lines = ["Here is the current project information:"]
        for project in PROFILE_DATA.get("projects", []):
            status = project.get("status", "Status not confirmed")
            lines.append(f"- **{project['title']}** — {status} {project['description']}")
            lines.append(f"  Technologies: {', '.join(project.get('tags', []))}.")
        return "\n".join(lines)

    if any(term in msg_lower for term in ["skill", "stack", "technology", "tech", "python", "fastapi", "react"]):
        return "Sujita's listed skills include: " + ", ".join(PROFILE_DATA.get("skills", [])) + "."

    if any(term in msg_lower for term in ["service", "pricing", "cost", "price", "rate", "budget"]):
        if any(term in msg_lower for term in ["price", "pricing", "cost", "rate", "budget"]):
            tiers = PROFILE_DATA.get("pricing_tiers", [])
            return "Published pricing information: " + "; ".join(
                f"{tier['tier']}: {tier['price_range']} ({tier['best_for']})" for tier in tiers
            )
        return "Services listed in the portfolio: " + "; ".join(
            f"{service['name']}: {service['description']}" for service in PROFILE_DATA.get("services", [])
        )

    if "@" in user_msg or any(term in msg_lower for term in ["appointment", "book a call", "consultation", "inquiry", "contact"]):
        return (
            "Ask Suji's AI intake is temporarily unavailable. Your message has not been submitted "
            "and no appointment has been booked. Please use the portfolio contact form or try again later."
        )

    return (
        "Ask Suji's AI response service is temporarily unavailable. I can still answer basic questions "
        "about the projects, skills, and services listed on this portfolio, but I cannot process free-form "
        "queries, submit inquiries, or book appointments right now. Please try again later."
    )

def run_agent_message(
    user_message: str,
    conversation_id: Optional[str] = None,
    db: Optional[Session] = None,
    is_admin_context: bool = False
) -> Tuple[str, str]:
    """
    Process a user message through the RAG + Persona LangChain agent, maintaining chat history.
    Strictly separates Public Visitor tools from Private Admin tools.

    - is_admin_context = False (Public): tools = [save_client_inquiry, book_appointment_request]
    - is_admin_context = True (Admin): tools = [trigger_job_search, list_recent_inquiries, get_proposal, send_whatsapp_message]
    """
    cid = conversation_id or str(uuid.uuid4())
    if cid not in CONVERSATION_STORE:
        CONVERSATION_STORE[cid] = []

    history = CONVERSATION_STORE[cid]
    llm = get_llm()

    if llm is None:
        reply = fallback_conversational_response(user_message, history, is_admin_context=is_admin_context)
        history.append({"role": "user", "content": user_message})
        history.append({"role": "assistant", "content": reply})
        return reply, cid

    try:
        # Step 1 & 2: RAG retrieval & dynamic prompt construction
        retrieved_chunks = retrieve_relevant_chunks(query=user_message, top_k=5, db=db)
        system_prompt = build_system_prompt(
            retrieved_chunks=retrieved_chunks,
            persona=SUJI_PERSONA,
            is_admin_context=is_admin_context
        )
        # Current structured profile is authoritative over stale vector chunks.
        system_prompt += (
            "\\n\\n=== CURRENT CANONICAL PORTFOLIO DATA (AUTHORITATIVE) ===\\n"
            + get_profile_context_str()
            + "\\nUse this current profile when it conflicts with older retrieved chunks. "
              "Never describe SoulCare as journaling or mental wellness. Distinguish shipped "
              "features from roadmap items and projects marked in development."
        )

        # Step 3: Agent initialization with LangChain and context-isolated tools
        from langchain.agents import create_agent
        from langchain_core.messages import HumanMessage, AIMessage

        if is_admin_context:
            tools = [trigger_job_search, list_recent_inquiries, get_proposal, send_whatsapp_message]
        else:
            tools = [save_client_inquiry, book_appointment_request]

        agent_graph = create_agent(model=llm, tools=tools, system_prompt=system_prompt)

        messages = []
        for h in history[-10:]:
            if h["role"] == "user":
                messages.append(HumanMessage(content=h["content"]))
            elif h["role"] == "assistant":
                messages.append(AIMessage(content=h["content"]))
        messages.append(HumanMessage(content=user_message))

        res = agent_graph.invoke({"messages": messages})

        reply = ""
        if isinstance(res, dict) and "messages" in res and res["messages"]:
            last_msg = res["messages"][-1]
            reply = getattr(last_msg, "content", str(last_msg))
        else:
            reply = str(res)

        if not reply:
            reply = "I'm here to assist you!"

        history.append({"role": "user", "content": user_message})
        history.append({"role": "assistant", "content": reply})

        return reply, cid

    except Exception as e:
        logger.error(f"Error executing RAG LangChain agent: {e}", exc_info=True)
        reply = fallback_conversational_response(user_message, history, is_admin_context=is_admin_context)
        history.append({"role": "user", "content": user_message})
        history.append({"role": "assistant", "content": reply})
        return reply, cid
