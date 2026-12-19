import type { ComponentProps } from "react";
import { cn } from "./cn";

const VARIANTS = {
  primary: "bg-lampara text-noche font-semibold hover:brightness-110",
  secondary: "border border-linea text-espuma font-medium hover:bg-marea",
};

export type ButtonVariant = keyof typeof VARIANTS;

/** Para enlaces con aspecto de botón: <Link className={buttonClasses()}>. */
export function buttonClasses(variant: ButtonVariant = "primary", className?: string) {
  return cn(
    "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-control px-6 py-3",
    "text-center disabled:cursor-not-allowed disabled:opacity-60",
    VARIANTS[variant],
    className,
  );
}

export function Button({
  variant,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & { variant?: ButtonVariant }) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />;
}
