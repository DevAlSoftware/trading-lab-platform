import { cn } from "./cn";

export function ProgressBar({
  value,
  max,
  label,
  tone = "bahia",
}: {
  value: number;
  max: number;
  /** Nombre accesible de la barra. */
  label: string;
  tone?: "bahia" | "lampara";
}) {
  const percent = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className="h-2.5 overflow-hidden rounded-full bg-noche"
    >
      <div
        className={cn("h-full rounded-full", tone === "bahia" ? "bg-bahia" : "bg-lampara")}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
