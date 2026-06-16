from __future__ import annotations

import logging
from hashlib import sha256

from fastapi import UploadFile

from app.schemas.comparison import ComparisonResponse, ImageComparisonResponse, ProductOffer
from app.services.marketplace import build_mock_offers
from app.services.persistence import log_search_history, save_price_history
from app.utils.cache import SimpleTTLCache
from app.utils.parsing import detect_marketplace, derive_title_from_url

logger = logging.getLogger(__name__)

_url_cache: SimpleTTLCache[ComparisonResponse] = SimpleTTLCache(max_items=512, ttl_seconds=300)
_image_cache: SimpleTTLCache[ImageComparisonResponse] = SimpleTTLCache(max_items=256, ttl_seconds=300)


async def compare_product_url(product_url: str) -> ComparisonResponse:
    cached_response = _url_cache.get(product_url)
    if cached_response is not None:
        return cached_response

    source_marketplace = detect_marketplace(product_url)
    product_title = derive_title_from_url(product_url)
    
    # Log search history in background (non-blocking)
    try:
        await log_search_history(
            query_type="url",
            query_value=product_url,
            product_title=product_title,
            metadata={"source_marketplace": source_marketplace},
        )
    except Exception as exc:
        logger.warning("Failed to log search history: %s", exc)
    
    matched_products = build_mock_offers(product_title=product_title, source_marketplace=source_marketplace)
    
    # Save price history in background
    for product in matched_products:
        try:
            product_id = f"{product.website_name}_{product_title}"
            await save_price_history(product_id, product.website_name, product.price)
        except Exception as exc:
            logger.warning("Failed to save price history: %s", exc)

    response = ComparisonResponse(
        source_url=product_url,
        source_marketplace=source_marketplace,
        product_title=product_title,
        matched_products=matched_products,
        total_matches=len(matched_products),
    )
    _url_cache.set(product_url, response)
    return response


async def compare_product_image(upload: UploadFile) -> ImageComparisonResponse:
    contents = await upload.read()

    image_hash = sha256(contents).hexdigest()
    cached_response = _image_cache.get(image_hash)
    if cached_response is not None:
        return cached_response

    title_hint = upload.filename.rsplit(".", 1)[0].replace("_", " ").replace("-", " ").strip()
    identified_title = title_hint.title() if title_hint else "Identified Product"
    if contents:
        identified_title = identified_title or "Identified Product"
    
    # Log search history in background
    try:
        await log_search_history(
            query_type="image",
            query_value=image_hash,
            product_title=identified_title,
            metadata={"image_filename": upload.filename},
        )
    except Exception as exc:
        logger.warning("Failed to log search history: %s", exc)

    matched_products = build_mock_offers(product_title=identified_title, source_marketplace="image-search")
    cheapest_matches = sorted(matched_products, key=lambda offer: (offer.price, -offer.rating))[:5]
    
    # Save price history
    for product in cheapest_matches:
        try:
            product_id = f"{product.website_name}_{identified_title}"
            await save_price_history(product_id, product.website_name, product.price)
        except Exception as exc:
            logger.warning("Failed to save price history: %s", exc)

    response = ImageComparisonResponse(
        identified_title=identified_title,
        matched_products=cheapest_matches,
        total_matches=len(cheapest_matches),
    )
    _image_cache.set(image_hash, response)
    return response
