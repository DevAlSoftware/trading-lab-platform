import Link from "next/link";
import { BRAND } from "@/lib/brand";

export function Lighthouse({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M12 28 L14 10 H18 L20 28 Z" className="fill-espuma" />
      <rect x="13.2" y="16" width="5.6" height="3" className="fill-noche" />
      <rect x="12.4" y="6" width="7.2" height="4" rx="1" className="fill-lampara" />
      <path
        d="M4 8 L11 8 M21 8 L28 8 M6 4 L11 6.5 M26 4 L21 6.5"
        className="stroke-lampara"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const SIZES = {
  md: { icon: 32, text: "text-[22px]" },
  lg: { icon: 56, text: "text-[44px]" },
};

export function Logo({ size = "md" }: { size?: keyof typeof SIZES }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-espuma">
      <Lighthouse size={SIZES[size].icon} />
      <span className={`font-title font-bold ${SIZES[size].text}`}>{BRAND.short}</span>
    </Link>
  );
}
