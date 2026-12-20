import Link from "next/link";
import { Lighthouse } from "@/components/brand/Logo";
import { buttonClasses } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-start gap-5 px-6 py-24">
      <Lighthouse size={56} />
      <h1 className="text-4xl font-bold">No encontramos esta página</h1>
      <p className="text-bruma">
        Puede que el enlace esté mal escrito o que la página todavía no exista.
      </p>
      <Link href="/" className={buttonClasses()}>
        Volver al inicio
      </Link>
    </main>
  );
}
