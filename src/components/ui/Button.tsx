import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../utils/cn";

import {
  buttonBaseStyles,
  buttonVariantStyles,
  buttonSizeStyles,
} from "./buttonStyles";

import type { ButtonVariant, ButtonSize } from "./buttonStyles";

import "./Button.css";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        buttonBaseStyles,
        "disabled:cursor-not-allowed disabled:opacity-50",
        buttonVariantStyles[variant],
        buttonSizeStyles[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
