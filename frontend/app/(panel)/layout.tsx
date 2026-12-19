import { PanelSidebar } from "@/components/layout/PanelSidebar";

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:rounded-control focus:bg-lampara focus:px-4 focus:py-2 focus:text-noche"
      >
        Saltar al contenido
      </a>
      <PanelSidebar />
      <div id="contenido" tabIndex={-1} className="min-w-0 flex-1">
        <div className="mx-auto w-full max-w-[1280px]">
          {children}
        </div>
      </div>
    </div>
  );
}
