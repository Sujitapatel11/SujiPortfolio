from fastapi import APIRouter
from fastapi.responses import RedirectResponse
from app.config import WHATSAPP_CONTACT_NUMBER

router = APIRouter(tags=["contact"])


@router.get("/api/contact/whatsapp", include_in_schema=False)
def whatsapp_contact():
    # Keep the destination number server-side; never return it in the response body.
    number = "".join(ch for ch in WHATSAPP_CONTACT_NUMBER if ch.isdigit())
    if not number:
        from fastapi import HTTPException
        raise HTTPException(status_code=503, detail="WhatsApp contact is not configured.")
    return RedirectResponse(url=f"https://wa.me/{number}", status_code=307)
