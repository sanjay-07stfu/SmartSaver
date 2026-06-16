from __future__ import annotations

import logging
from datetime import datetime, timezone

from app.db.mongodb import get_database
from app.models.comparison import PriceHistoryDocument, SearchHistoryDocument

logger = logging.getLogger(__name__)


async def log_search_history(query_type: str, query_value: str, product_title: str, metadata: dict = None) -> str:
    database = get_database()
    doc = SearchHistoryDocument(
        query_type=query_type,
        query_value=query_value,
        product_title=product_title,
        metadata=metadata or {},
    )

    try:
        result = await database.search_history.insert_one(doc.model_dump())
        logger.info("Search logged: %s", doc.id)
        return doc.id
    except Exception as exc:
        logger.error("Failed to log search: %s", exc)
        return ""


async def save_price_history(product_id: str, website_name: str, price: float) -> bool:
    database = get_database()
    doc = PriceHistoryDocument(
        product_id=product_id,
        website_name=website_name,
        price=price,
    )

    try:
        await database.price_history.insert_one(doc.model_dump())
        logger.info("Price history saved for %s on %s", product_id, website_name)
        return True
    except Exception as exc:
        logger.error("Failed to save price history: %s", exc)
        return False


async def get_search_history(limit: int = 10) -> list[dict]:
    database = get_database()
    try:
        docs = await database.search_history.find().sort("created_at", -1).limit(limit).to_list(limit)
        return docs or []
    except Exception as exc:
        logger.error("Failed to fetch search history: %s", exc)
        return []
