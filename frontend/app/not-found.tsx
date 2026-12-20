import Link from "next/link";
import { Lighthouse } from "@/components/layout/Logo";
import { PublicShell } from "@/components/layout/PublicShell";
import { buttonClasses } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PublicShell>
      <main className="mx-auto flex w-full max-w-xl flex-col items-start gap-5 py-12">
        <Lighthouse size={56} />
        <h1 className="text-4xl font-bold">No encontramos esta página</h1>
        <p className="text-bruma">
          Puede que el enlace esté mal escrito o que la página ya no exista.
        </p>
        <Link href="/" className={buttonClasses()}>
          Volver al inicio
        </Link>
      </main>
    </PublicShell>
  );
}
