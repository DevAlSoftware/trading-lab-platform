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
        "flex flex-col gap-3 rounded-card border bg-marea p-7",
        ACCENTS[accent],
        className,
      )}
      {...props}
    />
  );
}

/** Rótulo pequeño en mayúsculas sobre los títulos. */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[13px] font-medium tracking-[0.1em] text-bahia uppercase">
      {children}
    </span>
  );
}
