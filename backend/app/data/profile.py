"""
Single source of truth for Sujita's portfolio facts.
Read directly by FastAPI routes and the LangChain AI agent.
"""

PROFILE_DATA = {
    "name": "Sujita",
    "avatar_url": "/sujita.png",
    "title": "Full-Stack Engineer & AI Developer",
    "bio": (
        "Sujita is a full-stack engineer and AI developer specializing in high-performance "
        "web applications, custom FastAPI backends, LangChain AI agent integrations, and 3D web experiences."
    ),
    "skills": [
        "Full-Stack Web Development",
        "Python",
        "FastAPI",
        "PostgreSQL & SQLAlchemy",
        "React & Vite",
        "Three.js & React Three Fiber",
        "LangChain & LLM Agents (OpenAI / Anthropic)",
        "REST API Architecture",
        "Docker & Cloud Deployment",
        "TailwindCSS / UI Engineering"
    ],
    "projects": [
        {
            "title": "SoulCare",
            "status": "Production demo available; evolving social entertainment and creator monetization platform.",
            "description": (
                "A social entertainment platform for creators and communities, focused on content discovery, "
                "community interaction, real-time communication, and creator earnings. It is not a journaling "
                "or mental-wellness product."
            ),
            "features": [
                "Community feed and social interaction",
                "Creator monetization through virtual gifting and coins",
                "Live voice and video experiences using LiveKit",
                "Notifications and messaging workflows",
                "Cloud media storage architecture"
            ],
            "tags": ["Django", "PostgreSQL", "Redis", "React"],
            "featured": True
        },
        {
            "title": "CareerOS (ResumeRoast repository)",
            "status": "In development; no public production demo verified.",
            "description": (
                "An AI-assisted career and resume platform. The current repository documents a FastAPI backend "
                "foundation with job creation and retrieval endpoints, PostgreSQL/SQLModel integration, "
                "dependency injection, and Docker setup. Resume parsing, ATS analysis, and LLM feedback are roadmap work."
            ),
            "features": [
                "Implemented foundation: FastAPI application and health endpoint",
                "Implemented foundation: create-job and list-jobs API flows",
                "Implemented foundation: PostgreSQL and SQLModel integration",
                "Roadmap: resume upload and parsing",
                "Roadmap: ATS scoring and AI resume feedback"
            ],
            "tags": ["Python", "FastAPI", "PostgreSQL", "SQLModel", "Docker"],
            "featured": True
        },
        {
            "title": "HabitFlow",
            "status": "In development; no verified public production demo.",
            "description": (
                "A social habit-tracking application. Its README describes a MEAN-style architecture with "
                "Angular, Express, MongoDB, and Socket.IO, alongside habit streaks and community features."
            ),
            "features": [
                "README-described scope: habit tracking and streaks",
                "README-described scope: groups, community feed, and connections",
                "README-described scope: leaderboards",
                "README-described scope: motivational AI coach messages",
                "README-described scope: optional WhatsApp reminders"
            ],
            "tags": ["Angular", "Node.js", "Express", "MongoDB", "Socket.IO"],
            "featured": True
        },
        {
            "title": "UrmiNexus (AIEC)",
            "status": "Application demo available.",
            "description": (
                "A multi-tenant study-abroad consultancy platform. AIEC is its first consultancy tenant, "
                "using structured student intake and consultancy workflows."
            ),
            "features": [
                "Student inquiry lifecycle management",
                "Administrative and counsellor workflows",
                "Application progress tracking",
                "Study program and university recommendation workflows"
            ],
            "tags": ["Python", "FastAPI", "React", "PostgreSQL"],
            "featured": True
        }
    ],
    "services": [
        {
            "name": "Full-Stack Web Apps",
            "description": "Custom, modern web applications built from scratch with clean frontend interfaces and robust backends.",
            "deliverables": [
                "Responsive React/Vite web application",
                "FastAPI REST API backend integration",
                "PostgreSQL database design & setup",
                "Deployment pipeline setup"
            ]
        },
        {
            "name": "Backend/API Development",
            "description": "Scalable REST APIs, microservices, and database systems built for security and high performance.",
            "deliverables": [
                "FastAPI asynchronous REST endpoints",
                "SQLAlchemy ORM models & database migrations",
                "Authentication & authorization integration",
                "Comprehensive API documentation (OpenAPI/Swagger)"
            ]
        },
        {
            "name": "SaaS/MVP Building",
            "description": "Rapid development of Minimum Viable Products (MVPs) for startups to validate and launch product ideas quickly.",
            "deliverables": [
                "Full-stack MVP scoping & architecture",
                "Core product feature implementation",
                "User intake & lead qualification integration",
                "Production launch & Docker containerization"
            ]
        },
        {
            "name": "AI/ML Integration",
            "description": "Custom LangChain conversational agents, automated intake tools, RAG architectures, and LLM integrations.",
            "deliverables": [
                "LangChain agent design & custom tool creation",
                "OpenAI / Anthropic API integration with fallback handling",
                "Context-aware prompt engineering & memory management",
                "Lead qualification database persistence"
            ]
        }
    ],
    "pricing_tiers": [
        {
            "tier": "Starter / Focused Feature",
            "price_range": "$2,500 - $5,000",
            "best_for": "Single service, API backend, or focused component additions."
        },
        {
            "tier": "Growth / Standard App or AI Agent",
            "price_range": "$5,000 - $10,000",
            "best_for": "Complete MVP, Full-Stack Web App, or custom LangChain AI integration."
        },
        {
            "tier": "Enterprise / Complex Platform",
            "price_range": "$10,000+",
            "best_for": "Full SaaS platforms, multi-role systems (like AIEC/SoulCare), or 3D web platforms."
        }
    ],
    "availability": "Currently accepting new client projects and technical consultations."
}

def get_profile_context_str() -> str:
    """Format profile data into a clean, structured context string for LLM system prompts."""
    lines = []
    lines.append(f"Name: {PROFILE_DATA['name']}")
    lines.append(f"Title: {PROFILE_DATA['title']}")
    lines.append(f"Bio: {PROFILE_DATA['bio']}")
    lines.append(f"Availability: {PROFILE_DATA['availability']}\n")
    
    lines.append("=== SKILLS ===")
    for skill in PROFILE_DATA["skills"]:
        lines.append(f"- {skill}")
    lines.append("")
    
    lines.append("=== FEATURED PROJECTS ===")
    for p in PROFILE_DATA["projects"]:
        lines.append(f"Project Name: {p['title']}")
        if p.get("status"):
            lines.append(f"Project Status: {p['status']}")
        lines.append(f"Description: {p['description']}")
        lines.append(f"Key Features: {', '.join(p['features'])}")
        lines.append(f"Technologies: {', '.join(p['tags'])}\n")
        
    lines.append("=== SERVICES OFFERED ===")
    for s in PROFILE_DATA["services"]:
        lines.append(f"Service Name: {s['name']}")
        lines.append(f"Description: {s['description']}")
        lines.append(f"Deliverables: {', '.join(s['deliverables'])}\n")
        
    lines.append("=== PRICING TIERS ===")
    for pt in PROFILE_DATA["pricing_tiers"]:
        lines.append(f"Tier: {pt['tier']} | Price: {pt['price_range']} | Best For: {pt['best_for']}")
        
    return "\n".join(lines)
