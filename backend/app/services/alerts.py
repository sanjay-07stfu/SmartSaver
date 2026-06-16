from __future__ import annotations

import smtplib
from email.message import EmailMessage

from app.core.config import get_settings


async def send_price_alert(recipient_email: str, subject: str, body: str) -> bool:
    settings = get_settings()
    if not (settings.alerts_from_email and settings.alerts_smtp_host and settings.alerts_smtp_username and settings.alerts_smtp_password):
        return False

    message = EmailMessage()
    message["From"] = settings.alerts_from_email
    message["To"] = recipient_email
    message["Subject"] = subject
    message.set_content(body)

    with smtplib.SMTP(settings.alerts_smtp_host, settings.alerts_smtp_port) as smtp:
        if settings.alerts_smtp_use_tls:
            smtp.starttls()
        smtp.login(settings.alerts_smtp_username, settings.alerts_smtp_password)
        smtp.send_message(message)

    return True
