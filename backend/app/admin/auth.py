"""
Admin authentication: JWT issuance and validation.
Production credentials must be configured through environment variables.
"""
from datetime import datetime, timedelta, timezone
import logging
import secrets

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from passlib.context import CryptContext
import jwt

from app.config import (
    ADMIN_USERNAME,
    ADMIN_PASSWORD_HASH,
    JWT_SECRET_KEY,
    JWT_ALGORITHM,
    ACCESS_TOKEN_EXPIRE_MINUTES,
    IS_PRODUCTION,
)

logger = logging.getLogger("sujis_world.auth")
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

# One process-local key keeps development tokens verifiable for the lifetime
# of the process. Production must always provide JWT_SECRET_KEY.
_DEV_JWT_SECRET = secrets.token_urlsafe(48)
_DEV_PASSWORD_HASH = "$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW"


def get_effective_password_hash() -> str:
    """Return configured credentials; allow the documented fallback only in development."""
    if ADMIN_PASSWORD_HASH:
        return ADMIN_PASSWORD_HASH
    if IS_PRODUCTION:
        raise RuntimeError("ADMIN_PASSWORD_HASH must be configured in production.")
    logger.warning("Using the development-only admin password fallback. Never use it in production.")
    return _DEV_PASSWORD_HASH


def get_effective_jwt_secret() -> str:
    """Return the configured signing key, or a process-local development key."""
    if JWT_SECRET_KEY:
        return JWT_SECRET_KEY
    if IS_PRODUCTION:
        raise RuntimeError("JWT_SECRET_KEY must be configured in production.")
    logger.warning("JWT_SECRET_KEY is unset; using a temporary process-local development key.")
    return _DEV_JWT_SECRET


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)


def create_access_token(data: dict, expires_delta: timedelta = None) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + (
        expires_delta if expires_delta else timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, get_effective_jwt_secret(), algorithm=JWT_ALGORITHM)


def get_current_admin(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Validate the JWT Bearer token and return the admin identity."""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate admin credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(
            credentials.credentials,
            get_effective_jwt_secret(),
            algorithms=[JWT_ALGORITHM],
        )
        username = payload.get("sub")
        if username is None or username != ADMIN_USERNAME:
            raise credentials_exception
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token has expired. Please sign in again.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    except jwt.PyJWTError:
        raise credentials_exception
    return {"username": username, "role": "admin"}
