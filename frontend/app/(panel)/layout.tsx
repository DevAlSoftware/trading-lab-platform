import { PanelSidebar } from "@/components/layout/PanelSidebar";

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <PanelSidebar />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
