export type NavigationItem = {
  href: string;
  label: string;
};

export const navigationItems: NavigationItem[] = [
  { href: "/", label: "Обзор" },
  { href: "/settings", label: "Конструктор" },
  { href: "/preview", label: "Превью" },
  { href: "/analytics", label: "Аналитика" },
  { href: "/finance", label: "Финансы" },
  { href: "/orders", label: "Заказы" },
  { href: "/platform-settings", label: "Настройки" }
];
