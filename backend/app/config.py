from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application configuration loaded from environment variables."""

    app_name: str = "Arohan Cardiovascular Health Intelligence Platform"
    app_env: str = "development"
    cors_origins: list[str] = ["http://localhost:3000"]
    database_url: str = ""

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


settings = Settings()
