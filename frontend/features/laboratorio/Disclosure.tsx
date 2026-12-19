/** Bloque plegable. Se abre solo si adentro queda un campo inválido. */
export function Disclosure({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <details
      className="text-sm"
      onInvalidCapture={(e) => {
        e.currentTarget.open = true;
      }}
    >
      <summary className="cursor-pointer py-1 font-semibold text-lampara">{label}</summary>
      <div className="mt-2 flex flex-col gap-3">{children}</div>
    </details>
  );
}
