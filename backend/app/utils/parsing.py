from __future__ import annotations

from urllib.parse import urlparse

SUPPORTED_MARKETPLACES = {
    "amazon": ("amazon.",),
    "flipkart": ("flipkart.",),
    "meesho": ("meesho.",),
    "myntra": ("myntra.",),
    "ajio": ("ajio.",),
    "snapdeal": ("snapdeal.",),
}


def detect_marketplace(url: str) -> str:
    hostname = urlparse(url).netloc.lower()
    for marketplace, fragments in SUPPORTED_MARKETPLACES.items():
        if any(fragment in hostname for fragment in fragments):
            return marketplace
    return "unknown"


def derive_title_from_url(url: str) -> str:
    parsed = urlparse(url)
    segments = [segment for segment in parsed.path.split("/") if segment]
    if not segments:
        return "Unknown Product"

    slug = segments[-1]
    slug = slug.split("?")[0].split("#")[0]
    slug = slug.replace("-", " ").replace("_", " ")
    cleaned = " ".join(part for part in slug.split() if not part.isdigit())
    title = cleaned.strip().title()
    return title or "Unknown Product"
