import json
from pathlib import Path
from tempfile import NamedTemporaryFile
from threading import Lock

from app.core.config import settings
from app.core.errors import AppError


class FinanceLedgerStore:
    _lock = Lock()

    def __init__(self, path: Path | None = None) -> None:
        self.path = path or settings.finance_ledger_storage_path

    def _ensure_parent(self) -> None:
        self.path.parent.mkdir(parents=True, exist_ok=True)

    def _ensure_file(self) -> None:
        self._ensure_parent()
        if not self.path.exists():
            self.path.write_text("[]", encoding="utf-8")

    def _storage_error(self, message: str, exc: Exception | None = None) -> AppError:
        return AppError("FINANCE_LEDGER_STORAGE_FAILED", message, 500)

    def _read_all_unlocked(self) -> list[dict]:
        self._ensure_file()
        try:
            raw = self.path.read_text(encoding="utf-8")
        except OSError as exc:
            raise self._storage_error("Could not read finance ledger storage", exc) from exc
        if not raw.strip():
            return []
        try:
            data = json.loads(raw)
        except json.JSONDecodeError as exc:
            raise self._storage_error("Finance ledger storage contains invalid JSON", exc) from exc
        if not isinstance(data, list):
            raise self._storage_error("Finance ledger storage must contain a JSON array")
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
            raise self._storage_error("Could not write finance ledger storage", exc) from exc

    def append(self, records: list[dict]) -> None:
        with self._lock:
            existing = self._read_all_unlocked()
            existing.extend(records)
            self._write_all_unlocked(existing)

    def list_all(self) -> list[dict]:
        with self._lock:
            return self._read_all_unlocked()


class PayoutRequestsStore:
    _lock = Lock()

    def __init__(self, path: Path | None = None) -> None:
        self.path = path or settings.payout_requests_storage_path

    def _ensure_parent(self) -> None:
        self.path.parent.mkdir(parents=True, exist_ok=True)

    def _ensure_file(self) -> None:
        self._ensure_parent()
        if not self.path.exists():
            self.path.write_text("[]", encoding="utf-8")

    def _storage_error(self, message: str, exc: Exception | None = None) -> AppError:
        return AppError("PAYOUT_REQUESTS_STORAGE_FAILED", message, 500)

    def _read_all_unlocked(self) -> list[dict]:
        self._ensure_file()
        try:
            raw = self.path.read_text(encoding="utf-8")
        except OSError as exc:
            raise self._storage_error("Could not read payout requests storage", exc) from exc
        if not raw.strip():
            return []
        try:
            data = json.loads(raw)
        except json.JSONDecodeError as exc:
            raise self._storage_error("Payout requests storage contains invalid JSON", exc) from exc
        if not isinstance(data, list):
            raise self._storage_error("Payout requests storage must contain a JSON array")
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
            raise self._storage_error("Could not write payout requests storage", exc) from exc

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

    def list_all(self) -> list[dict]:
        with self._lock:
            return self._read_all_unlocked()
