from dataclasses import dataclass

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse


@dataclass(slots=True)
class AppError(Exception):
    error_code: str
    message: str
    status_code: int = 400


def app_error_response(error: AppError) -> JSONResponse:
    return JSONResponse(
        status_code=error.status_code,
        content={
            "status": "error",
            "error_code": error.error_code,
            "message": error.message,
        },
    )


async def app_error_handler(_: Request, exc: AppError) -> JSONResponse:
    return app_error_response(exc)


async def request_validation_error_handler(
    _: Request, exc: RequestValidationError
) -> JSONResponse:
    first_error = exc.errors()[0] if exc.errors() else {}
    error_type = first_error.get("type")
    location = first_error.get("loc", [])
    field_name = location[-1] if location else "field"

    if error_type == "missing":
        app_error = AppError("MISSING_REQUIRED_FIELD", f"{field_name} is required", 400)
    else:
        app_error = AppError("MISSING_REQUIRED_FIELD", "Invalid request payload", 400)

    return app_error_response(app_error)


def register_error_handlers(app: FastAPI) -> None:
    app.add_exception_handler(AppError, app_error_handler)
    app.add_exception_handler(RequestValidationError, request_validation_error_handler)
