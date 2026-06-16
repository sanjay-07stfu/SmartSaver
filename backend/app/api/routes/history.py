from fastapi import APIRouter, HTTPException, status

from app.schemas.comparison import PriceHistoryPoint
from app.services.history import fetch_price_history

router = APIRouter(prefix="", tags=["history"])


@router.get("/price-history/{product_id}", response_model=list[PriceHistoryPoint])
async def get_price_history(product_id: str) -> list[PriceHistoryPoint]:
    try:
        return await fetch_price_history(product_id)
    except Exception as exc:  # pragma: no cover - defensive API boundary
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to load price history.",
        ) from exc
