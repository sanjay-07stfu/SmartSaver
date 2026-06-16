from datetime import datetime, timezone
from typing import Any
from uuid import uuid4

from pydantic import BaseModel, Field


class SearchHistoryDocument(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid4()))
    query_type: str
    query_value: str
    product_title: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    metadata: dict[str, Any] = Field(default_factory=dict)


class PriceHistoryDocument(BaseModel):
    product_id: str
    website_name: str
    price: float
    recorded_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
