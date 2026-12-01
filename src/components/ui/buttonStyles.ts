export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export const buttonBaseStyles =
  "inline-flex items-center justify-center gap-2 font-semibold motion-reduce:transition-none";

export const buttonVariantStyles: Record<ButtonVariant, string> = {
  primary: "gaming-button gaming-button--primary",
  secondary: "gaming-button gaming-button--secondary",
  ghost:
    "bg-transparent text-muted transition-colors duration-200 hover:text-foreground",
};

export const buttonSizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-2 text-sm",
  md: "px-5 py-3 text-base",
  lg: "px-7 py-4 text-lg",
};
