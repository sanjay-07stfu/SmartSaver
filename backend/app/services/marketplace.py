from __future__ import annotations

from dataclasses import dataclass
from hashlib import sha256

from app.schemas.comparison import ProductOffer

MARKETPLACES = ["amazon", "flipkart", "meesho", "myntra", "ajio", "snapdeal"]


@dataclass(frozen=True)
class MarketplaceProfile:
    name: str
    price_factor: float
    delivery_fee: float
    rating_offset: float


PROFILES = {
    "amazon": MarketplaceProfile(name="Amazon", price_factor=1.0, delivery_fee=0.0, rating_offset=0.4),
    "flipkart": MarketplaceProfile(name="Flipkart", price_factor=0.98, delivery_fee=0.0, rating_offset=0.2),
    "meesho": MarketplaceProfile(name="Meesho", price_factor=0.82, delivery_fee=40.0, rating_offset=-0.2),
    "myntra": MarketplaceProfile(name="Myntra", price_factor=1.05, delivery_fee=0.0, rating_offset=0.5),
    "ajio": MarketplaceProfile(name="Ajio", price_factor=0.95, delivery_fee=0.0, rating_offset=0.1),
    "snapdeal": MarketplaceProfile(name="Snapdeal", price_factor=0.88, delivery_fee=25.0, rating_offset=-0.1),
}


def _stable_seed(text: str) -> int:
    return int(sha256(text.encode("utf-8")).hexdigest()[:8], 16)


def build_mock_offers(product_title: str, source_marketplace: str) -> list[ProductOffer]:
    base_seed = _stable_seed(product_title)
    # Convert to INR: base price in rupees (USD price * 83)
    base_price = (499 + (base_seed % 4500)) * 83
    source_slug = product_title.lower().replace(" ", "-")
    offers: list[ProductOffer] = []

    for index, marketplace in enumerate(MARKETPLACES):
        if marketplace == source_marketplace:
            continue
        profile = PROFILES[marketplace]
        price = round(max(8000.0, base_price * profile.price_factor * (1 + (index * 0.01))), 2)
        discount = round(min(70.0, max(0.0, 100 - (price / (base_price * 1.1)) * 100)), 2)
        rating = round(min(5.0, max(0.0, 3.2 + profile.rating_offset + ((base_seed % 12) / 10))), 1)
        offers.append(
            ProductOffer(
                website_name=profile.name,
                product_title=product_title,
                price=price,
                discount_percentage=discount,
                rating=rating,
                product_url=f"https://www.{marketplace}.com/search?q={source_slug}",
                delivery_charges=profile.delivery_fee,
            )
        )

    offers.sort(key=lambda offer: (offer.price, -offer.rating))
    return offers
