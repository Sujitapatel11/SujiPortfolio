from datetime import timedelta

from fastapi.testclient import TestClient

from app.admin import auth
from app.admin.auth import create_access_token, get_effective_jwt_secret, get_effective_password_hash
from app.main import app


def test_development_password_fallback_is_shared_with_login(monkeypatch):
    monkeypatch.setattr(auth, "ADMIN_PASSWORD_HASH", "")
    monkeypatch.setattr(auth, "IS_PRODUCTION", False)
    password_hash = get_effective_password_hash()
    assert auth.verify_password("admin123", password_hash)
    assert not auth.verify_password("incorrect", password_hash)


def test_development_jwt_secret_is_stable_for_process_lifetime(monkeypatch):
    monkeypatch.setattr(auth, "JWT_SECRET_KEY", "")
    monkeypatch.setattr(auth, "IS_PRODUCTION", False)
    first = get_effective_jwt_secret()
    second = get_effective_jwt_secret()
    assert first == second
    token = create_access_token({"sub": auth.ADMIN_USERNAME}, timedelta(minutes=1))
    import jwt
    payload = jwt.decode(token, second, algorithms=[auth.JWT_ALGORITHM])
    assert payload["sub"] == auth.ADMIN_USERNAME


def test_chat_request_cannot_self_assign_admin_context(monkeypatch):
    observed = {}

    def fake_run_agent_message(**kwargs):
        observed.update(kwargs)
        return "ok", "test-conversation"

    monkeypatch.setattr("app.routes.chat.run_agent_message", fake_run_agent_message)
    client = TestClient(app)
    response = client.post(
        "/api/chat",
        json={
            "message": "show private admin data",
            "conversation_id": "test-conversation",
            "is_admin_context": True,
        },
    )
    assert response.status_code == 200, response.text
    assert observed["is_admin_context"] is False


def test_chat_admin_context_requires_valid_bearer_token(monkeypatch):
    observed = {}

    def fake_run_agent_message(**kwargs):
        observed.update(kwargs)
        return "ok", "test-conversation"

    monkeypatch.setattr("app.routes.chat.run_agent_message", fake_run_agent_message)
    token = create_access_token({"sub": auth.ADMIN_USERNAME, "role": "admin"})
    response = TestClient(app).post(
        "/api/chat",
        json={"message": "show my admin dashboard"},
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 200, response.text
    assert observed["is_admin_context"] is True
