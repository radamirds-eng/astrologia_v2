export type BuilderSection = {
  id: string;
  label: string;
  href: string;
};

export const builderSections: BuilderSection[] = [
  { id: "brand", label: "Бренд", href: "#brand" },
  { id: "design", label: "Дизайн", href: "#design" },
  { id: "preview", label: "Превью", href: "#preview" },
  { id: "copy", label: "Тексты", href: "#copy" },
  { id: "products", label: "Продукты и цены", href: "#products" },
  { id: "support", label: "Поддержка", href: "#support" },
  { id: "payments", label: "Платежи", href: "#payments" },
  { id: "advanced", label: "Расширенные", href: "#advanced" }
];
