import json
from pathlib import Path
from tempfile import NamedTemporaryFile
from threading import Lock

from app.core.config import settings
from app.core.errors import AppError


class TenantStore:
    _lock = Lock()

    def __init__(self, path: Path | None = None) -> None:
        self.path = path or settings.tenants_storage_path

    def _ensure_parent(self) -> None:
        self.path.parent.mkdir(parents=True, exist_ok=True)

    def _ensure_file(self) -> None:
        self._ensure_parent()
        if not self.path.exists():
            self.path.write_text("[]", encoding="utf-8")

    def _storage_error(self, message: str, exc: Exception | None = None) -> AppError:
        return AppError("TENANT_STORAGE_FAILED", message, 500)

    def _read_all_unlocked(self) -> list[dict]:
        self._ensure_file()
        try:
            raw = self.path.read_text(encoding="utf-8")
        except OSError as exc:
            raise self._storage_error("Could not read tenant storage", exc) from exc
        if not raw.strip():
            return []
        try:
            data = json.loads(raw)
        except json.JSONDecodeError as exc:
            raise self._storage_error("Tenant storage contains invalid JSON", exc) from exc
        if not isinstance(data, list):
            raise self._storage_error("Tenant storage must contain a JSON array")
        return data

    def _write_all_unlocked(self, records: list[dict]) -> None:
        self._ensure_parent()
        payload = json.dumps(records, ensure_ascii=False, indent=2)
        try:
            with NamedTemporaryFile(
                "w",
                encoding="utf-8",
                dir=self.path.parent,
                delete=False,
            ) as tmp_file:
                tmp_file.write(payload)
                temp_path = Path(tmp_file.name)
            temp_path.replace(self.path)
        except OSError as exc:
            raise self._storage_error("Could not write tenant storage", exc) from exc

    def save(self, record: dict) -> None:
        with self._lock:
            records = self._read_all_unlocked()
            updated = False
            for index, existing in enumerate(records):
                if existing.get("id") == record["id"]:
                    records[index] = record
                    updated = True
                    break
            if not updated:
                records.append(record)
            self._write_all_unlocked(records)

    def update(self, tenant_id: str, patch: dict) -> dict:
        with self._lock:
            records = self._read_all_unlocked()
            for index, existing in enumerate(records):
                if existing.get("id") == tenant_id:
                    updated = {**existing, **patch}
                    records[index] = updated
                    self._write_all_unlocked(records)
                    return updated
        raise AppError("TENANT_NOT_FOUND", "Tenant not found", 404)

    def get(self, tenant_id: str) -> dict:
        with self._lock:
            for record in self._read_all_unlocked():
                if record.get("id") == tenant_id:
                    return record
        raise AppError("TENANT_NOT_FOUND", "Tenant not found", 404)

    def get_by_slug(self, slug: str) -> dict:
        with self._lock:
            for record in self._read_all_unlocked():
                if record.get("slug") == slug:
                    return record
        raise AppError("TENANT_NOT_FOUND", "Tenant not found", 404)

    def list_all(self) -> list[dict]:
        with self._lock:
            return self._read_all_unlocked()
