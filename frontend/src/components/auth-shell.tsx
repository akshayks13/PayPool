import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Brand } from "@/components/brand";

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-white lg:grid lg:grid-cols-[1.04fr_.96fr]">
      <section className="flex min-w-0 flex-col px-5 py-6 sm:px-10 lg:px-12 xl:px-16">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" aria-label="PayPool home">
            <Brand />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-blue-700"
          >
            <ArrowLeft size={15} /> Back to home
          </Link>
        </div>
        <div className="mx-auto flex w-full max-w-[470px] flex-1 flex-col justify-center py-10 sm:py-12">
          {children}
        </div>
        <p className="flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck size={15} className="text-[#197456]" /> Purchases always
          require individual approval.
        </p>
      </section>
      <aside
        className="sticky top-0 hidden h-dvh p-4 pl-0 lg:block"
        aria-label="PayPool shared buying"
      >
        <div className="relative isolate h-full overflow-hidden rounded-[26px] bg-[#132f29]">
          <Image
            src="/wholesale-team.webp"
            fill
            sizes="50vw"
            alt=""
            className="object-cover object-right"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101f1c]/95 via-[#10251f]/20 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 max-w-[570px] xl:bottom-12 xl:left-12">
            <p className="text-4xl font-medium leading-[1.1] tracking-[-.06em] text-white xl:text-5xl">
              Wholesale buying works better together.
            </p>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-white/85">
              Join compatible buying requests, share delivery costs and approve
              every final order in your own workspace.
            </p>
          </div>
        </div>
      </aside>
    </main>
  );
}
