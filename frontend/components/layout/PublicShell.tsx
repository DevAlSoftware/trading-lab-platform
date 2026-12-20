import { PublicNav } from "./PublicNav";

/** Marco de las páginas públicas: encabezado de borde a borde y contenido en contenedor amplio. */
export function PublicShell({
  current,
  action,
  children,
}: {
  current?: string;
  action?: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <div className="sticky top-0 z-30 w-full border-b border-linea/50 bg-[#060f19]/85 backdrop-blur-md">
        <div className="w-full px-6 lg:px-14">
          <PublicNav current={current} action={action} />
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-[1520px] flex-1 flex-col gap-14 px-6 py-12 lg:px-14">
        {children}
      </div>
    </div>
  );
}
