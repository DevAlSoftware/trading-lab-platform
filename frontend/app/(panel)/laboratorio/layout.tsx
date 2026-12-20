import { SubNav } from "@/components/layout/SubNav";

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SubNav section="laboratorio" />
      {children}
    </>
  );
}
