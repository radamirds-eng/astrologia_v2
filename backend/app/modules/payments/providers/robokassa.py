from __future__ import annotations

import hashlib
from urllib.parse import urlencode

from app.core.errors import AppError


def format_out_sum(amount: int) -> str:
    return f"{amount:.2f}"


def _sorted_shp_parts(shp_params: dict[str, str]) -> list[str]:
    return [f"{key}={value}" for key, value in sorted(shp_params.items())]


def build_payment_signature_base(
    *,
    merchant_login: str,
    out_sum: str,
    inv_id: int,
    password1: str,
    shp_params: dict[str, str],
) -> str:
    parts = [merchant_login, out_sum, str(inv_id), password1, *_sorted_shp_parts(shp_params)]
    return ":".join(parts)


def build_result_signature_base(
    *,
    out_sum: str,
    inv_id: int,
    password2: str,
    shp_params: dict[str, str],
) -> str:
    parts = [out_sum, str(inv_id), password2, *_sorted_shp_parts(shp_params)]
    return ":".join(parts)


def build_robokassa_signature(base: str, algorithm: str) -> str:
    normalized = algorithm.lower()
    if normalized == "md5":
        digest = hashlib.md5(base.encode("utf-8")).hexdigest()
    elif normalized == "sha256":
        digest = hashlib.sha256(base.encode("utf-8")).hexdigest()
    else:
        raise AppError(
            "ROBOKASSA_UNSUPPORTED_HASH",
            f"Unsupported Robokassa hash algorithm: {algorithm}",
            500,
        )
    return digest.upper()


def verify_robokassa_result_signature(
    *,
    out_sum: str,
    inv_id: int,
    signature_value: str,
    password2: str,
    shp_params: dict[str, str],
    algorithm: str,
) -> bool:
    base = build_result_signature_base(
        out_sum=out_sum,
        inv_id=inv_id,
        password2=password2,
        shp_params=shp_params,
    )
    expected = build_robokassa_signature(base, algorithm)
    return expected == signature_value.strip().upper()


def build_robokassa_payment_url(
    *,
    payment_url: str,
    merchant_login: str,
    out_sum: str,
    inv_id: int,
    description: str,
    signature_value: str,
    culture: str,
    test_mode: bool,
    shp_params: dict[str, str],
    success_url: str | None = None,
    fail_url: str | None = None,
) -> str:
    query: dict[str, str | int] = {
        "MerchantLogin": merchant_login,
        "OutSum": out_sum,
        "InvId": inv_id,
        "Description": description,
        "SignatureValue": signature_value,
        "Culture": culture,
    }
    if test_mode:
        query["IsTest"] = 1
    if success_url:
        query["SuccessURL"] = success_url
    if fail_url:
        query["FailURL"] = fail_url
    for key, value in sorted(shp_params.items()):
        query[key] = value
    return f"{payment_url}?{urlencode(query)}"
