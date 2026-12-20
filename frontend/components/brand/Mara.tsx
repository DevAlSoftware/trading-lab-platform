import { BRAND } from "@/lib/brand";

/** Mara aparece en transiciones (bienvenida, logro, aviso); no interrumpe las herramientas. */
export function MaraAvatar({ size = 44 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center rounded-full bg-lampara font-title font-bold text-noche"
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      {BRAND.guide[0]}
    </span>
  );
}

export function MaraSays({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 rounded-card border border-linea bg-noche px-[18px] py-4">
      <MaraAvatar />
      <p className="text-[15px] leading-normal">
        <strong>{BRAND.guide}:</strong> “{children}”
      </p>
    </div>
  );
}
