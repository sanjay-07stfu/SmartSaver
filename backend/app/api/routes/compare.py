from fastapi import APIRouter, File, HTTPException, UploadFile, status

from app.schemas.comparison import ComparisonRequest, ComparisonResponse, ImageComparisonResponse
from app.services.comparison import compare_product_image, compare_product_url

router = APIRouter(prefix="", tags=["comparison"])


@router.post("/compare-url", response_model=ComparisonResponse)
async def compare_url(payload: ComparisonRequest) -> ComparisonResponse:
    try:
        return await compare_product_url(str(payload.product_url))
    except Exception as exc:  # pragma: no cover - defensive API boundary
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to compare product URL.",
        ) from exc


@router.post("/compare-image", response_model=ImageComparisonResponse)
async def compare_image(file: UploadFile = File(...)) -> ImageComparisonResponse:
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Please upload a valid image file.")

    try:
        return await compare_product_image(file)
    except Exception as exc:  # pragma: no cover - defensive API boundary
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to compare product image.",
        ) from exc
