from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field, HttpUrl


MarketplaceName = Literal["amazon", "flipkart", "meesho", "myntra", "ajio", "snapdeal"]


class ComparisonRequest(BaseModel):
    product_url: HttpUrl


class ImageComparisonRequest(BaseModel):
    pass


class ProductOffer(BaseModel):
    website_name: str
    product_title: str
    price: float
    discount_percentage: float = Field(ge=0, le=100)
    rating: float = Field(ge=0, le=5)
    product_url: HttpUrl
    delivery_charges: float = Field(ge=0)


class ComparisonResponse(BaseModel):
    source_url: HttpUrl
    source_marketplace: str
    product_title: str
    matched_products: list[ProductOffer]
    total_matches: int


class ImageComparisonResponse(BaseModel):
    identified_title: str
    matched_products: list[ProductOffer]
    total_matches: int


class PriceHistoryPoint(BaseModel):
    product_id: str
    website_name: str
    price: float
    recorded_at: datetime
