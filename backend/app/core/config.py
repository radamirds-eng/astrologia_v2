from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

from app.core.errors import AppError


REPO_ROOT = Path(__file__).resolve().parents[3]
BACKEND_ROOT = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    api_version: str = "0.1.0"
    app_env: str = "local"
    backend_port: int = 8000
    database_url: str = "postgresql://astro:astro@localhost:5432/astro_platform"
    ai_provider: str = "mock"
    openai_api_key: str = ""
    openai_model: str = "gpt-4.1-mini"
    prompts_dir: str = "backend/prompts"
    examples_dir: str = "backend/examples"
    generations_storage: str = "backend/data/generations.json"
    default_tenant_id: str = "demo-tenant"
    default_tenant_slug: str = "demo-astrologer"
    tenants_storage: str = "backend/data/tenants.json"
    analytics_storage: str = "backend/data/analytics_events.json"
    orders_storage: str = "backend/data/orders.json"
    payments_storage: str = "backend/data/payments.json"
    finance_ledger_storage: str = "backend/data/finance_ledger.json"
    payout_requests_storage: str = "backend/data/payout_requests.json"
    platform_fee_rate: float = 0.20
    robokassa_enabled: bool = False
    robokassa_test_mode: bool = True
    robokassa_merchant_login: str = ""
    robokassa_password1: str = ""
    robokassa_password2: str = ""
    robokassa_hash_algorithm: str = "md5"
    robokassa_payment_url: str = "https://auth.robokassa.ru/Merchant/Index.aspx"
    robokassa_success_url: str = ""
    robokassa_fail_url: str = ""
    robokassa_default_culture: str = "ru"
    astro_engine_mode: str = "dev"
    cors_allowed_origins: str = "http://localhost:3000,http://localhost:3001"

    def resolve_path(self, raw_path: str) -> Path:
        path = Path(raw_path)
        if path.is_absolute():
            return path
        return REPO_ROOT / path

    @property
    def cors_allowed_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_allowed_origins.split(",") if origin.strip()]

    @property
    def prompts_path(self) -> Path:
        return self.resolve_path(self.prompts_dir)

    @property
    def examples_path(self) -> Path:
        return self.resolve_path(self.examples_dir)

    @property
    def generations_storage_path(self) -> Path:
        return self.resolve_path(self.generations_storage)

    @property
    def tenants_storage_path(self) -> Path:
        return self.resolve_path(self.tenants_storage)

    @property
    def analytics_storage_path(self) -> Path:
        return self.resolve_path(self.analytics_storage)

    @property
    def orders_storage_path(self) -> Path:
        return self.resolve_path(self.orders_storage)

    @property
    def payments_storage_path(self) -> Path:
        return self.resolve_path(self.payments_storage)

    @property
    def finance_ledger_storage_path(self) -> Path:
        return self.resolve_path(self.finance_ledger_storage)

    @property
    def payout_requests_storage_path(self) -> Path:
        return self.resolve_path(self.payout_requests_storage)

    def require_robokassa_config(self) -> None:
        if not self.robokassa_enabled:
            raise AppError("ROBOKASSA_DISABLED", "Robokassa integration is disabled", 503)
        missing = [
            name
            for name, value in {
                "ROBOKASSA_MERCHANT_LOGIN": self.robokassa_merchant_login,
                "ROBOKASSA_PASSWORD1": self.robokassa_password1,
                "ROBOKASSA_PASSWORD2": self.robokassa_password2,
            }.items()
            if not str(value).strip()
        ]
        if missing:
            raise AppError(
                "ROBOKASSA_NOT_CONFIGURED",
                f"Missing Robokassa configuration: {', '.join(missing)}",
                503,
            )


settings = Settings()
