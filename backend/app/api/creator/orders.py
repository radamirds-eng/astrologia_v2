from fastapi import APIRouter, Query

from app.modules.orders import get_creator_order, list_creator_orders
from app.modules.orders.schemas import (
    CreatorOrderDetailResponse,
    CreatorOrderStatus,
    CreatorOrdersListResponse,
    OrderPeriod,
    ProductType,
)

router = APIRouter(tags=["creator-orders"])


@router.get(
    "/api/creator/orders",
    response_model=CreatorOrdersListResponse,
    response_model_by_alias=True,
)
def creator_orders_list(
    period: OrderPeriod = Query(default="30d"),
    status: CreatorOrderStatus | None = Query(default=None),
    product_type: ProductType | None = Query(default=None, alias="productType"),
    limit: int = Query(default=50, ge=1, le=200),
) -> CreatorOrdersListResponse:
    return list_creator_orders(
        period=period,
        status=status,
        product_type=product_type,
        limit=limit,
    )


@router.get(
    "/api/creator/orders/{order_id}",
    response_model=CreatorOrderDetailResponse,
    response_model_by_alias=True,
)
def creator_order_detail(order_id: str) -> CreatorOrderDetailResponse:
    return get_creator_order(order_id)
