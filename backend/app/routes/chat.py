from typing import Optional
import logging

from fastapi import APIRouter, Depends, HTTPException, Request, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.database import get_db
from app.agent import run_agent_message
from app.admin.auth import (
    ADMIN_USERNAME,
    get_current_admin,
)

logger = logging.getLogger("sujis_world.chat")
router = APIRouter(prefix="/api/chat", tags=["chat"])


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=4000, example="What services does Sujita offer?")
    conversation_id: Optional[str] = Field(None, max_length=128, example="conv_12345")
    # Kept for backwards compatibility only. The server never trusts this flag.
    is_admin_context: Optional[bool] = Field(False, exclude=True)


class ChatResponse(BaseModel):
    reply: str
    conversation_id: str


def _authenticated_admin(request: Request) -> bool:
    """Return true only when the bearer token passes the shared admin dependency."""
    from fastapi.security import HTTPAuthorizationCredentials

    authorization = request.headers.get("Authorization", "")
    scheme, _, token = authorization.partition(" ")
    if scheme.lower() != "bearer" or not token.strip():
        return False
    try:
        credentials = HTTPAuthorizationCredentials(scheme="Bearer", credentials=token.strip())
        admin = get_current_admin(credentials)
        return admin.get("username") == ADMIN_USERNAME
    except HTTPException:
        return False


@router.post("", response_model=ChatResponse, status_code=status.HTTP_200_OK)
def chat_with_agent(req: ChatRequest, request: Request, db: Session = Depends(get_db)):
    """Public intake chat; admin-only tools are enabled only by a valid bearer token."""
    is_admin = _authenticated_admin(request)
    try:
        reply, cid = run_agent_message(
            user_message=req.message,
            conversation_id=req.conversation_id,
            db=db,
            is_admin_context=is_admin,
        )
        return ChatResponse(reply=reply, conversation_id=cid)
    except Exception:
        logger.exception("Chat agent request failed.")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="The assistant is temporarily unavailable. Please try again shortly.",
        ) from None
