import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";
import type { ComponentType } from "react";

interface SocialLink {
  label: string;
  href: string;
  icon: ComponentType<{
    size?: number;
    className?: string;
  }>;
  external: boolean;
}

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/blksy",
    icon: FaGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/feed/",
    icon: FaLinkedin,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:boleksy14@gmail.com",
    icon: Mail,
    external: false,
  },
];
