import type { ComponentProps } from "react";
import { cn } from "./cn";

const ACCENTS = {
  none: "border-linea",
  lampara: "border-lampara",
  bahia: "border-bahia",
  coral: "border-coral",
};

export function Card({
  accent = "none",
  className,
  ...props
}: ComponentProps<"div"> & { accent?: keyof typeof ACCENTS }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-card border bg-marea p-[26px]",
        ACCENTS[accent],
        className,
      )}
      {...props}
    />
  );
}

/** Rótulo pequeño en mayúsculas sobre los títulos. */
export function Eyebrow({
  tone = "bahia",
  children,
}: {
  tone?: "bahia" | "lampara";
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "text-[13px] font-medium tracking-[0.12em] uppercase",
        tone === "bahia" ? "text-bahia" : "text-lampara",
      )}
    >
      {children}
    </span>
  );
}
