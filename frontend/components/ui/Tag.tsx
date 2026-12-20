import { cn } from "./cn";

const TONES = {
  neutral: "border-linea text-bruma",
  lampara: "border-lampara text-lampara",
  bahia: "border-bahia text-bahia",
  coral: "border-coral text-coral",
};

export function Tag({
  tone = "neutral",
  children,
}: {
  tone?: keyof typeof TONES;
  children: React.ReactNode;
}) {
  return (
    <span className={cn("inline-block rounded-full border px-3 py-1 text-[13px]", TONES[tone])}>
      {children}
    </span>
  );
}
