from __future__ import annotations

import logging
from datetime import datetime, timezone

from app.db.mongodb import get_database
from app.schemas.comparison import PriceHistoryPoint

logger = logging.getLogger(__name__)


async def fetch_price_history(product_id: str) -> list[PriceHistoryPoint]:
    database = get_database()
    
    try:
        records = await database.price_history.find({"product_id": product_id}).sort("recorded_at", -1).to_list(100)
    except Exception as exc:
        logger.error("Failed to fetch price history: %s", exc)
        return []

    history: list[PriceHistoryPoint] = []
    for record in records:
        try:
            history.append(
                PriceHistoryPoint(
                    product_id=record["product_id"],
                    website_name=record["website_name"],
                    price=record["price"],
                    recorded_at=record.get("recorded_at") or datetime.now(timezone.utc),
                )
            )
        except Exception as exc:
            logger.warning("Failed to parse price history record: %s", exc)
            continue

    return history
