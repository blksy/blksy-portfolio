import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../utils/cn";

import {
  buttonBaseStyles,
  buttonVariantStyles,
  buttonSizeStyles,
} from "./buttonStyles";

import type { ButtonVariant, ButtonSize } from "./buttonStyles";

import "./Button.css";

interface GamingLinkProps extends ComponentPropsWithoutRef<"a"> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

function GamingLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: GamingLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        buttonBaseStyles,
        buttonVariantStyles[variant],
        buttonSizeStyles[size],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}

export default GamingLink;
