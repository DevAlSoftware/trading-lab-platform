import type { ComponentProps } from "react";
import { cn } from "./cn";

const VARIANTS = {
  primary: "bg-lampara text-noche hover:brightness-110",
  secondary: "border border-linea text-espuma hover:bg-marea",
  /** Sobre fondos claros, como el bloque color lámpara. */
  dark: "bg-noche text-espuma hover:brightness-125",
};

const SIZES = {
  md: "min-h-12 px-6 py-3 text-base",
  lg: "min-h-14 px-[30px] py-4 text-lg",
};

interface ButtonStyle {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  className?: string;
}

/** Para enlaces con aspecto de botón: <Link className={buttonClasses()}>. */
export function buttonClasses(
  variant: ButtonStyle["variant"] = "primary",
  { size = "md", className }: Omit<ButtonStyle, "variant"> = {},
) {
  return cn(
    "inline-flex cursor-pointer items-center justify-center rounded-control text-center font-semibold",
    "disabled:cursor-not-allowed disabled:opacity-60",
    SIZES[size],
    VARIANTS[variant],
    className,
  );
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & ButtonStyle) {
  return <button type={type} className={buttonClasses(variant, { size, className })} {...props} />;
}
