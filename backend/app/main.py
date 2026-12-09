import re

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse
from fastapi.middleware.cors import CORSMiddleware

from app.config import ADMIN_WHATSAPP_NUMBER, CORS_ORIGINS, validate_production_config
from app.routes import inquiries, chat, admin, assistant
from app.data.profile import PROFILE_DATA

# Fail fast when required production settings are missing or insecure.
validate_production_config()

app = FastAPI(
    title="Suji's World Backend API",
    description="Backend API for interactive portfolio, inquiries CRUD, and AI intake agent.",
    version="1.0.0",
)

# Database schema is managed exclusively by Alembic migrations.
# Do not call Base.metadata.create_all() during application startup.
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)

app.include_router(inquiries.router)
app.include_router(chat.router)
app.include_router(admin.router)
app.include_router(assistant.router)


@app.get("/api/health")
def health_check():
    """Health check endpoint for Docker and monitoring."""
    return {"status": "ok", "app": "Suji's World API", "version": "1.0.0"}


@app.get("/api/profile")
def get_profile():
    """Single source of truth profile data endpoint."""
    return PROFILE_DATA


@app.get("/api/contact/whatsapp", include_in_schema=False)
def contact_whatsapp():
    """Redirect to the private WhatsApp destination without exposing it in the frontend."""
    digits = re.sub(r"\D", "", ADMIN_WHATSAPP_NUMBER)
    if not 8 <= len(digits) <= 15:
        raise HTTPException(
            status_code=503,
            detail="WhatsApp contact is not configured. Please use the email contact option.",
        )
    return RedirectResponse(url=f"https://wa.me/{digits}", status_code=307)
