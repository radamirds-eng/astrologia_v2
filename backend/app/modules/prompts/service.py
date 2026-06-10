import re
from pathlib import Path

from app.core.config import settings
from app.core.errors import AppError
from app.modules.products import ProductConfig, get_product_config


VARIABLE_PATTERN = re.compile(r"{{\s*([a-zA-Z0-9_]+)\s*}}")


def _read_file(path: Path, missing_error_code: str, missing_message: str) -> str:
    try:
        return path.read_text(encoding="utf-8")
    except FileNotFoundError as exc:
        raise AppError(missing_error_code, missing_message, 500) from exc


def build_prompt(product_type: str, variables: dict[str, str]) -> tuple[str, ProductConfig]:
    product = get_product_config(product_type)
    prompt_path = settings.prompts_path / product.prompt_file
    prompt_template = _read_file(prompt_path, "PROMPT_NOT_FOUND", "Prompt file not found")

    example_text_parts: list[str] = []
    for example_file in product.example_files:
        example_path = settings.examples_path / example_file
        example_text_parts.append(
            _read_file(example_path, "EXAMPLE_NOT_FOUND", "Example file not found").strip()
        )

    all_variables = {
        **variables,
        "example_text": "\n\n".join(part for part in example_text_parts if part),
    }

    rendered = prompt_template
    for key, value in all_variables.items():
        rendered = rendered.replace(f"{{{{{key}}}}}", value)

    if VARIABLE_PATTERN.search(rendered):
        raise AppError(
            "UNREPLACED_PROMPT_VARIABLES",
            "Prompt template contains unreplaced variables",
            500,
        )

    return rendered, product
