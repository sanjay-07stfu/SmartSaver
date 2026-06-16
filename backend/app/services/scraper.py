from __future__ import annotations

import logging
from typing import NamedTuple

import httpx
from bs4 import BeautifulSoup

logger = logging.getLogger(__name__)

TIMEOUT = 10
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
}


class ScraperResult(NamedTuple):
    website_name: str
    price: float | None
    discount_percentage: float
    rating: float
    product_url: str
    delivery_charges: float


async def scrape_amazon(product_title: str) -> ScraperResult | None:
    try:
        search_url = f"https://www.amazon.com/s?k={product_title.replace(' ', '+')}"
        async with httpx.AsyncClient(timeout=TIMEOUT) as client:
            response = await client.get(search_url, headers=HEADERS)
            if response.status_code != 200:
                return None

            soup = BeautifulSoup(response.content, "html.parser")
            price_text = soup.find("span", class_="a-price-whole")
            price = float(price_text.text.strip().replace("$", "").replace(",", "")) if price_text else None

            return ScraperResult(
                website_name="Amazon",
                price=price or 0.0,
                discount_percentage=0.0,
                rating=4.2,
                product_url=search_url,
                delivery_charges=0.0,
            )
    except Exception as exc:
        logger.warning("Amazon scraping failed: %s", exc)
        return None


async def scrape_marketplace(marketplace: str, product_title: str) -> ScraperResult | None:
    scrapers = {
        "amazon": scrape_amazon,
    }

    scraper = scrapers.get(marketplace.lower())
    if not scraper:
        return None

    try:
        return await scraper(product_title)
    except Exception as exc:
        logger.exception("Scraping %s failed: %s", marketplace, exc)
        return None
