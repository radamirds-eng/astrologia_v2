export type NavigationItem = {
  href: string;
  label: string;
};

export const navigationItems: NavigationItem[] = [
  { href: "/overview", label: "Overview" },
  { href: "/analytics", label: "Analytics" },
  { href: "/audience", label: "Audience" },
  { href: "/readings", label: "Readings" },
  { href: "/finance", label: "Finance" },
  { href: "/settings", label: "Settings" },
  { href: "/integration", label: "Integration" }
];
