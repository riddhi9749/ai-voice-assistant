import logging

from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pymongo.errors import PyMongoError

from app.utils.exceptions import AppError

logger = logging.getLogger(__name__)

VALUE_ERROR_PREFIX = "Value error, "


async def handle_app_error(_: Request, exc: AppError) -> JSONResponse:
    return JSONResponse({"detail": exc.detail}, status_code=exc.status_code, headers=exc.headers)


async def handle_validation_error(_: Request, exc: RequestValidationError) -> JSONResponse:
    errors = [
        {
            "field": ".".join(str(part) for part in error["loc"][1:]),
            "message": error["msg"].removeprefix(VALUE_ERROR_PREFIX),
        }
        for error in exc.errors()
    ]
    first = errors[0]
    is_custom = exc.errors()[0]["type"] == "value_error"
    detail = first["message"] if is_custom or not first["field"] else f"{first['field']}: {first['message']}"
    return JSONResponse(
        {"detail": detail, "errors": errors},
        status_code=422,
    )


async def handle_database_error(request: Request, exc: PyMongoError) -> JSONResponse:
    logger.error("Database error on %s %s: %s", request.method, request.url.path, exc)
    return JSONResponse(
        {"detail": "The service is temporarily unavailable. Please try again in a few minutes."},
        status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
    )


async def handle_unexpected_error(request: Request, exc: Exception) -> JSONResponse:
    logger.error("Unhandled error on %s %s", request.method, request.url.path, exc_info=exc)
    return JSONResponse(
        {"detail": "Something went wrong. Please try again."},
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
    )


def register_exception_handlers(app: FastAPI) -> None:
    app.add_exception_handler(AppError, handle_app_error)
    app.add_exception_handler(RequestValidationError, handle_validation_error)
    app.add_exception_handler(PyMongoError, handle_database_error)
    app.add_exception_handler(Exception, handle_unexpected_error)
