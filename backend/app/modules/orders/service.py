from __future__ import annotations

from datetime import UTC, datetime, timedelta
from uuid import uuid4

from app.core.config import settings
from app.core.errors import AppError
from app.modules.generations.schemas import GenerateRequest, GenerationRecord
from app.modules.orders.schemas import (
    CreatorOrderClient,
    CreatorOrderDetailResponse,
    CreatorOrderRecord,
    CreatorOrderReport,
    CreatorOrdersListResponse,
    CreatorReportDetailResponse,
    CreatorReportRecord,
    CreatorReportsListResponse,
    OrderPeriod,
    ProductType,
)
from app.modules.orders.store import OrdersStore

PRODUCT_LABELS: dict[str, str] = {
    "free": "Бесплатный разбор",
    "low_ticket_personal_growth": "Личность и потенциал",
    "low_ticket_money": "Деньги и карьера",
    "low_ticket_relationships": "Отношения",
    "main_product": "Полный персональный разбор",
}

PRODUCT_AMOUNTS: dict[str, int] = {
    "free": 0,
    "low_ticket_personal_growth": 2490,
    "low_ticket_money": 2490,
    "low_ticket_relationships": 2490,
    "main_product": 2990,
}


def _get_store(store: OrdersStore | None = None) -> OrdersStore:
    return store or OrdersStore()


def _parse_timestamp(value: str) -> datetime:
    normalized = value.replace("Z", "+00:00")
    try:
        parsed = datetime.fromisoformat(normalized)
    except ValueError as exc:
        raise AppError("INVALID_TIMESTAMP", "Timestamp must be ISO-8601 datetime", 400) from exc
    if parsed.tzinfo is None:
        return parsed.replace(tzinfo=UTC)
    return parsed.astimezone(UTC)


def _period_window(period: OrderPeriod, now: datetime | None = None) -> tuple[datetime, datetime]:
    current = now or datetime.now(tz=UTC)
    if period == "today":
        start = current.replace(hour=0, minute=0, second=0, microsecond=0)
        return start, current
    days = {"7d": 7, "30d": 30, "90d": 90}[period]
    start = (current - timedelta(days=days)).replace(hour=0, minute=0, second=0, microsecond=0)
    return start, current


def _payment_status_for_product(product_type: str) -> str:
    if product_type == "free":
        return "free"
    return "pending_payment"


def _product_title(product_type: str) -> str:
    return PRODUCT_LABELS.get(product_type, product_type)


def _product_amount(product_type: str) -> int:
    return PRODUCT_AMOUNTS.get(product_type, 0)


def create_order_from_generation(
    payload: GenerateRequest,
    record: GenerationRecord,
    store: OrdersStore | None = None,
) -> CreatorOrderRecord:
    now = record.completed_at or record.updated_at or GenerationRecord.timestamp()
    order_id = f"ord-{uuid4().hex[:8]}"
    product_type = record.product_type
    payment_status = _payment_status_for_product(product_type)
    title = _product_title(product_type)

    order = CreatorOrderRecord(
        id=order_id,
        tenant_id=settings.default_tenant_id,
        product_type=product_type,
        status="completed",
        payment_status=payment_status,
        generation_status="completed",
        delivery_status="ready",
        client=CreatorOrderClient(name=payload.name),
        report=CreatorOrderReport(
            generation_id=record.id,
            report_id=record.id,
            product_type=product_type,
            title=title,
            generated_at=now,
        ),
        amount=_product_amount(product_type),
        currency="RUB",
        source="miniapp",
        created_at=now,
        updated_at=now,
    )

    _get_store(store).save(order.model_dump(by_alias=True))
    return order


def create_checkout_order(
    payload: GenerateRequest,
    store: OrdersStore | None = None,
) -> CreatorOrderRecord:
    now = datetime.now(tz=UTC).isoformat().replace("+00:00", "Z")
    order_id = f"ord-{uuid4().hex[:8]}"
    product_type = payload.product_type
    title = _product_title(product_type)

    order = CreatorOrderRecord(
        id=order_id,
        tenant_id=settings.default_tenant_id,
        product_type=product_type,
        status="new",
        payment_status="pending_payment",
        generation_status="pending",
        delivery_status="not_started",
        client=CreatorOrderClient(name=payload.name),
        report=CreatorOrderReport(
            generation_id=f"checkout-pending-{order_id}",
            report_id=f"checkout-pending-{order_id}",
            product_type=product_type,
            title=title,
            generated_at=None,
        ),
        amount=_product_amount(product_type),
        currency="RUB",
        source="miniapp",
        created_at=now,
        updated_at=now,
        checkout_payload=payload.model_dump(),
    )

    _get_store(store).save(order.model_dump(by_alias=True))
    return order


def get_checkout_order(
    order_id: str,
    store: OrdersStore | None = None,
) -> CreatorOrderRecord:
    record = _get_store(store).get(order_id)
    order = CreatorOrderRecord.model_validate(record)
    if not order.checkout_payload:
        raise AppError("CHECKOUT_ORDER_INVALID", "Order is not a checkout order", 400)
    return order


def can_generate_for_order(order: CreatorOrderRecord) -> bool:
    return order.payment_status == "paid" and order.generation_status != "completed"


def complete_checkout_order_generation(
    order_id: str,
    record: GenerationRecord,
    store: OrdersStore | None = None,
) -> CreatorOrderRecord:
    orders = _get_store(store)
    order_data = orders.get(order_id)
    now = record.completed_at or record.updated_at or GenerationRecord.timestamp()
    product_type = record.product_type
    title = _product_title(product_type)

    order_data["status"] = "completed"
    order_data["generationStatus"] = "completed"
    order_data["deliveryStatus"] = "ready"
    order_data["updatedAt"] = now
    order_data["report"] = CreatorOrderReport(
        generation_id=record.id,
        report_id=record.id,
        product_type=product_type,
        title=title,
        generated_at=now,
    ).model_dump(by_alias=True)
    orders.save(order_data)
    return CreatorOrderRecord.model_validate(order_data)


def delete_order(order_id: str, store: OrdersStore | None = None) -> None:
    _get_store(store).delete(order_id)


def _filter_orders(
    *,
    period: OrderPeriod,
    tenant_id: str | None = None,
    status: str | None = None,
    product_type: ProductType | None = None,
    store: OrdersStore | None = None,
) -> list[dict]:
    tenant = tenant_id or settings.default_tenant_id
    start, end = _period_window(period)
    filtered: list[dict] = []

    for order in _get_store(store).list_all():
        if order.get("tenantId") != tenant:
            continue
        if status and order.get("status") != status:
            continue
        if product_type and order.get("productType") != product_type:
            continue
        created_at = order.get("createdAt")
        if not isinstance(created_at, str):
            continue
        try:
            created = _parse_timestamp(created_at)
        except AppError:
            continue
        if start <= created <= end:
            filtered.append(order)

    filtered.sort(key=lambda item: item.get("createdAt", ""), reverse=True)
    return filtered


def list_creator_orders(
    *,
    period: OrderPeriod = "30d",
    status: str | None = None,
    product_type: ProductType | None = None,
    limit: int = 50,
    tenant_id: str | None = None,
    store: OrdersStore | None = None,
) -> CreatorOrdersListResponse:
    filtered = _filter_orders(
        period=period,
        tenant_id=tenant_id,
        status=status,
        product_type=product_type,
        store=store,
    )
    items = [CreatorOrderRecord.model_validate(item) for item in filtered[:limit]]
    return CreatorOrdersListResponse(items=items, total=len(filtered))


def get_creator_order(
    order_id: str,
    store: OrdersStore | None = None,
) -> CreatorOrderDetailResponse:
    record = _get_store(store).get(order_id)
    return CreatorOrderDetailResponse(order=CreatorOrderRecord.model_validate(record))


def _order_to_report(order: CreatorOrderRecord) -> CreatorReportRecord:
    return CreatorReportRecord(
        report_id=order.report.generation_id,
        order_id=order.id,
        tenant_id=order.tenant_id,
        generation_id=order.report.generation_id,
        product_type=order.product_type,
        title=order.report.title,
        client_name=order.client.name,
        generated_at=order.report.generated_at,
        payment_status=order.payment_status,
        delivery_status=order.delivery_status,
    )


def list_creator_reports(
    *,
    period: OrderPeriod = "30d",
    limit: int = 50,
    tenant_id: str | None = None,
    store: OrdersStore | None = None,
) -> CreatorReportsListResponse:
    orders = list_creator_orders(
        period=period,
        limit=limit,
        tenant_id=tenant_id,
        store=store,
    )
    items = [_order_to_report(order) for order in orders.items]
    return CreatorReportsListResponse(items=items, total=orders.total)


def get_creator_report(
    report_id: str,
    store: OrdersStore | None = None,
) -> CreatorReportDetailResponse:
    for order in _get_store(store).list_all():
        report = order.get("report") or {}
        if report.get("generationId") == report_id or report.get("reportId") == report_id:
            parsed = CreatorOrderRecord.model_validate(order)
            return CreatorReportDetailResponse(report=_order_to_report(parsed), order=parsed)
    raise AppError("REPORT_NOT_FOUND", "Report not found", 404)


def update_order_payment_status(
    order_id: str,
    payment_status: str,
    store: OrdersStore | None = None,
) -> CreatorOrderRecord:
    orders = _get_store(store)
    record = orders.get(order_id)
    now = datetime.now(tz=UTC).isoformat().replace("+00:00", "Z")
    record["paymentStatus"] = payment_status
    record["updatedAt"] = now
    orders.save(record)
    return CreatorOrderRecord.model_validate(record)
