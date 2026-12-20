import { AppShell } from "@/components/layout/AppShell";
import { RequireSession } from "@/features/cuenta/RequireSession";

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell>
      <RequireSession>{children}</RequireSession>
    </AppShell>
  );
}
