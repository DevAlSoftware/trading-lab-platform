import { RISK_TEXT } from "@/lib/brand";

export function RiskNotice({
  variant = "full",
  text,
}: {
  variant?: keyof typeof RISK_TEXT;
  /** Texto que manda la API (`disclaimer`); reemplaza al de la variante. */
  text?: string;
}) {
  return (
    <div
      role="note"
      aria-label="Aviso de riesgo"
      className="rounded-notice border border-coral px-5 py-4 text-sm leading-normal"
    >
      <strong className="text-coral">Aviso de riesgo.</strong> {text ?? RISK_TEXT[variant]}
    </div>
  );
}
