from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.config import settings


def create_app() -> FastAPI:
    """Initialize and configure the FastAPI application."""
    application = FastAPI(
        title=settings.app_name,
        version="0.1.0",
        description="Backend API for Arohan Cardiovascular Health Intelligence Platform",
    )

    application.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    application.include_router(api_router, prefix="/api")

    @application.get("/", tags=["health"])
    def root() -> dict[str, str]:
        return {"service": settings.app_name, "status": "ok"}

    @application.get("/health", tags=["health"])
    def health_check() -> dict[str, str]:
        return {"status": "healthy"}

    return application


app = create_app()
