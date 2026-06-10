import json
from pathlib import Path
from threading import Lock

from app.core.config import settings
from app.core.errors import AppError


class GenerationStore:
    _lock = Lock()

    def __init__(self, path: Path | None = None) -> None:
        self.path = path or settings.generations_storage_path

    def _ensure_file(self) -> None:
        self.path.parent.mkdir(parents=True, exist_ok=True)
        if not self.path.exists():
            self.path.write_text("[]", encoding="utf-8")

    def _read_all(self) -> list[dict]:
        self._ensure_file()
        with self._lock:
            raw = self.path.read_text(encoding="utf-8")
            if not raw.strip():
                return []
            return json.loads(raw)

    def _write_all(self, records: list[dict]) -> None:
        self._ensure_file()
        with self._lock:
            self.path.write_text(json.dumps(records, ensure_ascii=False, indent=2), encoding="utf-8")

    def save(self, record: dict) -> None:
        records = self._read_all()
        updated = False
        for index, existing in enumerate(records):
            if existing.get("id") == record["id"]:
                records[index] = record
                updated = True
                break
        if not updated:
            records.append(record)
        self._write_all(records)

    def get(self, generation_id: str) -> dict:
        for record in self._read_all():
            if record.get("id") == generation_id:
                return record
        raise AppError("GENERATION_NOT_FOUND", "Generation not found", 404)
