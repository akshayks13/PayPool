import Image from "next/image";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-mark ${className}`} aria-hidden="true">
      <Image
        src="/paypool-logo.png"
        alt=""
        width={2172}
        height={724}
        sizes="112px"
        priority
      />
    </span>
  );
}

export function Brand({ onDark = false }: { onDark?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 ${onDark ? "text-white" : "text-ink"}`}
    >
      <BrandMark />
      <span className="text-[23px] font-semibold leading-none tracking-[-0.065em]">
        PayPool
      </span>
    </span>
  );
}
