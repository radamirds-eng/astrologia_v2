from dataclasses import dataclass

from app.core.errors import AppError


@dataclass(frozen=True, slots=True)
class ProductConfig:
    product_type: str
    prompt_file: str
    example_files: list[str]
    pdf_template_key: str


PRODUCT_REGISTRY: dict[str, ProductConfig] = {
    "free": ProductConfig(
        product_type="free",
        prompt_file="free.txt",
        example_files=["free_example_1.txt", "free_example_2.txt"],
        pdf_template_key="free_default",
    ),
    "low_ticket_personal_growth": ProductConfig(
        product_type="low_ticket_personal_growth",
        prompt_file="low_ticket_personal_growth.txt",
        example_files=["low_ticket_personal_growth_example.txt"],
        pdf_template_key="low_ticket_default",
    ),
    "low_ticket_money": ProductConfig(
        product_type="low_ticket_money",
        prompt_file="low_ticket_money.txt",
        example_files=["low_ticket_money_example.txt"],
        pdf_template_key="low_ticket_default",
    ),
    "low_ticket_relationships": ProductConfig(
        product_type="low_ticket_relationships",
        prompt_file="low_ticket_relationships.txt",
        example_files=["low_ticket_relationships_example.txt"],
        pdf_template_key="low_ticket_default",
    ),
    "main_product": ProductConfig(
        product_type="main_product",
        prompt_file="main_product.txt",
        example_files=["main_product_example.txt"],
        pdf_template_key="main_product_default",
    ),
}


def get_product_config(product_type: str) -> ProductConfig:
    try:
        return PRODUCT_REGISTRY[product_type]
    except KeyError as exc:
        raise AppError("INVALID_PRODUCT_TYPE", "Invalid product_type", 400) from exc
