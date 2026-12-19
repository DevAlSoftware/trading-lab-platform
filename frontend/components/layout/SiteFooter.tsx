import { BRAND, PLACEHOLDERS, RISK_TEXT } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="flex flex-col gap-3 border-t border-linea pt-8 pb-12 text-sm leading-relaxed text-bruma">
      <span role="note" aria-label="Aviso de riesgo">
        <strong className="text-coral">Aviso de riesgo.</strong> {RISK_TEXT.full}
      </span>
      <span>
        {BRAND.full} · {PLACEHOLDERS.company} · {PLACEHOLDERS.contact}
      </span>
    </footer>
  );
}
