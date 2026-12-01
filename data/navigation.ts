import { House, UserRound, Code2, FolderCode, Mail } from "lucide-react";

import type { LucideIcon } from "lucide-react";

interface NavigationItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const navigationItems: NavigationItem[] = [
  {
    label: "Home",
    href: "#home",
    icon: House,
  },
  {
    label: "About",
    href: "#about",
    icon: UserRound,
  },
  {
    label: "Tech Stack",
    href: "#tech-stack",
    icon: Code2,
  },
  {
    label: "Projects",
    href: "#projects",
    icon: FolderCode,
  },
  {
    label: "Contact",
    href: "#contact",
    icon: Mail,
  },
];
export const sectionIds = navigationItems.map(({ href }) =>
  href.replace("#", ""),
);
