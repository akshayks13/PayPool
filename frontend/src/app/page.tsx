import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  CircleCheck,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Store,
  Truck,
  Users,
} from "lucide-react";
import { Brand } from "@/components/brand";
import { LandingOrderPreview } from "@/components/landing-order-preview";

const steps = [
  {
    icon: Sparkles,
    title: "Start with what you need",
    text: "Describe your product, quantity, deadline and maximum delivered price. PayPool compares real supplier catalog data.",
  },
  {
    icon: Users,
    title: "Buy alongside nearby shops",
    text: "Combine compatible requests to reach wholesale price tiers and share the cost of a supplier’s delivery run.",
  },
  {
    icon: ShieldCheck,
    title: "Approve your own purchase",
    text: "Review your exact allocation, authorize your payment through PayPal and keep track of delivery and receipts.",
  },
];

export default function LandingPage() {
  return (
    <main className="overflow-hidden bg-[#f6f7f3] text-ink">
      <header className="mx-auto max-w-[1440px] px-5 sm:px-9 lg:px-14">
        <nav
          aria-label="Main navigation"
          className="flex h-[84px] items-center justify-between gap-4 border-b border-[#dfe4df]"
        >
          <Link href="/" aria-label="PayPool home">
            <Brand />
          </Link>
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a className="transition hover:text-blue-700" href="#how-it-works">
              How it works
            </a>
            <a className="transition hover:text-blue-700" href="#businesses">
              For businesses
            </a>
            <a className="transition hover:text-blue-700" href="#buyer-control">
              Payment control
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link
              className="hidden text-sm font-semibold hover:text-blue-700 sm:inline"
              href="/login"
            >
              Sign in
            </Link>
            <Link
              className="marketing-button !min-h-10 !px-4 !py-2.5"
              href="/login"
            >
              Try PayPool <ArrowUpRight size={16} />
            </Link>
          </div>
        </nav>
      </header>
      <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 pb-14 pt-12 sm:px-9 lg:grid-cols-[.97fr_1.03fr] lg:gap-14 lg:px-14 lg:pb-20 lg:pt-16">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-slate-600">
            <span className="grid h-7 w-7 place-items-center rounded-full border border-[#d5e3dc] bg-[#e8f3eb] text-[#197456]">
              <Store size={15} />
            </span>{" "}
            Built for independent retailers
          </div>
          <h1 className="mt-7 max-w-[690px] text-[3.05rem] font-medium leading-[1.02] tracking-[-.07em] text-ink sm:text-[4.1rem] xl:text-[5.4rem]">
            Small shops.
            <br /> <span className="text-[#3154ce]">Shared buying</span>
            <br className="hidden xl:block" /> power.
          </h1>
          <p className="mt-6 max-w-[530px] text-lg leading-[1.65] text-slate-600 sm:text-[20px]">
            Get wholesale prices by buying with nearby businesses. PayPool
            compares suppliers, splits delivery costs and puts every purchase in
            your hands.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="marketing-button" href="/login">
              Explore the demo <ArrowRight size={18} />
            </Link>
            <a className="marketing-link" href="#how-it-works">
              See how it works <ChevronRight size={17} />
            </a>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-medium text-slate-600">
            <span className="flex items-center gap-1.5">
              <CircleCheck size={16} className="text-[#197456]" />{" "}
              Supplier-backed estimates
            </span>
            <span className="flex items-center gap-1.5">
              <CircleCheck size={16} className="text-[#197456]" /> Individual
              PayPal approval
            </span>
          </div>
        </div>
        <div className="relative min-w-0 lg:pl-3">
          <div className="relative isolate min-h-[360px] overflow-hidden rounded-[26px] bg-[#dbe5dc] sm:min-h-[470px] lg:min-h-[540px]">
            <Image
              src="/wholesale-team.webp"
              alt="Independent shop owners reviewing wholesale inventory together"
              fill
              priority
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="object-cover object-right"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#142d29]/45 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 max-w-[340px] rounded-2xl border border-white/70 bg-white/95 p-4 shadow-float backdrop-blur sm:bottom-7 sm:left-7 sm:p-5">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e3f2ea] text-[#197456]">
                  <PackageCheck size={20} />
                </span>
                <div>
                  <div className="text-sm font-semibold">Shared rice order</div>
                  <div className="text-[11px] text-slate-500">
                    Illustrative quote · 3 shops
                  </div>
                </div>
                <span className="ml-auto rounded-full bg-[#e3f2ea] px-2 py-1 text-[10px] font-semibold text-[#197456]">
                  Quote ready
                </span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-1.5">
                {["GreenMart", "Corner Store", "Fresh Basket"].map((name) => (
                  <div
                    className="rounded-lg bg-slate-50 p-2 text-center"
                    key={name}
                  >
                    <span className="block truncate text-[10px] text-slate-500">
                      {name}
                    </span>
                    <span className="mt-1 block text-xs font-semibold">
                      30 kg
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t pt-3">
                <div>
                  <p className="text-[11px] text-slate-500">
                    Delivered per shop
                  </p>
                  <p className="text-[27px] font-semibold leading-tight tracking-[-.055em]">
                    $48.00
                  </p>
                </div>
                <span className="flex items-center gap-1 rounded-full bg-[#e3f2ea] px-2.5 py-1.5 text-[11px] font-medium text-[#197456]">
                  <ArrowDownRight size={14} /> $13 less
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="how-it-works"
        className="border-y border-[#dfe4df] bg-white px-5 py-16 sm:px-9 lg:px-14 lg:py-24"
      >
        <div className="mx-auto max-w-[1328px]">
          <div className="grid items-end gap-4 lg:grid-cols-2">
            <h2 className="max-w-2xl text-[2.5rem] font-medium leading-[1.08] tracking-[-.06em] sm:text-5xl">
              The wholesale advantage, in every order.
            </h2>
            <p className="max-w-lg text-base leading-7 text-slate-600 lg:justify-self-end">
              See how buying together can reduce unit prices and freight. Change
              the number of shops in this example to explore the difference.
            </p>
          </div>
          <div className="mt-10 rounded-[28px] bg-[#eef2ed] p-3 sm:p-6 lg:p-10">
            <LandingOrderPreview />
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3 md:divide-x md:divide-slate-200 md:gap-0">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <article
                className={`flex flex-col items-start ${i ? "md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}
                key={title}
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf2ed] text-[#197456]">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-slate-600">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section
        id="businesses"
        className="mx-auto max-w-[1440px] px-5 py-16 sm:px-9 lg:px-14 lg:py-24"
      >
        <h2 className="max-w-3xl text-[2.5rem] font-medium leading-tight tracking-[-.06em] sm:text-5xl">
          One network, from shelf to supplier.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-7 text-slate-600">
          Every participant has a dedicated workspace to move the same agreement
          forward.
        </p>
        <div className="mt-9 grid gap-4 md:grid-cols-2">
          <article className="overflow-hidden rounded-2xl border border-[#dce5dd] bg-[#eaf1e9] p-6 sm:p-8">
            <Store size={25} className="text-[#197456]" />
            <h3 className="mt-5 text-2xl font-semibold">Retailers</h3>
            <p className="mt-2 max-w-md text-[15px] leading-7 text-slate-600">
              Find suitable products, approve allocations within your limit and
              follow your orders from quote to receipt.
            </p>
            <div className="mt-7 overflow-hidden rounded-xl border border-[#d4e0d6] bg-white p-4 shadow-panel">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">Your buying request</div>
                <Sparkles size={17} className="text-blue-700" />
              </div>
              <p className="mt-3 rounded-lg bg-slate-50 px-3 py-3 text-sm leading-6 text-slate-600">
                30 kg rice · delivery by Friday · max $1.70/kg
              </p>
              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="text-xs text-slate-500">
                  Best shared estimate
                </span>
                <span className="text-sm font-semibold text-[#197456]">
                  $1.60/kg delivered
                </span>
              </div>
            </div>
            <Link
              href="/login"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-blue-700"
            >
              Explore the retailer workspace <ArrowUpRight size={16} />
            </Link>
          </article>
          <article className="overflow-hidden rounded-2xl border border-[#dbe2ef] bg-[#e9edf7] p-6 sm:p-8">
            <Truck size={25} className="text-blue-700" />
            <h3 className="mt-5 text-2xl font-semibold">
              Suppliers and drivers
            </h3>
            <p className="mt-2 max-w-md text-[15px] leading-7 text-slate-600">
              See shared demand, validate capacity, clear group quotes and
              coordinate delivery evidence in one place.
            </p>
            <div className="mt-7 rounded-xl border border-[#d5dced] bg-white p-4 shadow-panel">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">Delivery run</div>
                <span className="rounded-full bg-[#e3f2ea] px-2 py-1 text-[11px] font-medium text-[#197456]">
                  Authorized
                </span>
              </div>
              <div className="mt-4 space-y-2">
                {["GreenMart", "Corner Store", "Fresh Basket"].map(
                  (name, i) => (
                    <div key={name} className="flex items-center gap-3 text-sm">
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700">
                        {i + 1}
                      </span>
                      <span className="flex-1">{name}</span>
                      <span className="text-xs text-slate-500">30 kg</span>
                      <Check size={15} className="text-[#197456]" />
                    </div>
                  ),
                )}
              </div>
            </div>
            <Link
              href="/login"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-blue-700"
            >
              Explore supplier and delivery tools <ArrowUpRight size={16} />
            </Link>
          </article>
        </div>
      </section>
      <section id="buyer-control" className="bg-ink text-white">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-9 lg:grid-cols-[1fr_.8fr] lg:px-14 lg:py-20">
          <div>
            <ShieldCheck size={29} className="text-[#8fd8b8]" />
            <h2 className="mt-5 max-w-2xl text-[2.5rem] font-medium leading-[1.1] tracking-[-.06em] sm:text-5xl">
              Collective demand. Individual control.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
              Your price ceiling stays in place. Each buyer must approve the
              final allocation, and the payment authorization is recorded before
              dispatch.
            </p>
            <Link
              href="/login"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-[#dfeee5]"
            >
              Try the demo <ArrowRight size={18} />
            </Link>
          </div>
          <div className="self-center rounded-xl border border-white/15 bg-white/5 p-5 sm:p-7">
            <div className="space-y-5">
              {[
                {
                  title: "Set your limit",
                  desc: "Define the maximum delivered unit price.",
                },
                {
                  title: "Review the exact quote",
                  desc: "Supplier price and shared freight are calculated together.",
                },
                {
                  title: "Authorize your payment",
                  desc: "Delivery checks precede capture. Changed terms require new approval.",
                },
              ].map(({ title, desc }) => (
                <div className="flex items-start gap-4" key={title}>
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-[#8fd8b8]">
                    <Check size={17} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-300">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 border-t border-white/15 pt-4 text-xs leading-5 text-slate-300">
              The public demo uses fictional businesses and PayPal Sandbox or
              simulated payments.
            </div>
          </div>
        </div>
      </section>
      <footer className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-5 py-9 sm:px-9 lg:px-14">
        <Link href="/" aria-label="PayPool home">
          <Brand />
        </Link>
        <p className="text-sm text-slate-500">
          Shared buying power for independent businesses.
        </p>
        <div className="flex items-center gap-5 text-sm font-medium text-slate-600">
          <a href="#how-it-works">How it works</a>
          <Link href="/login">Sign in</Link>
        </div>
      </footer>
    </main>
  );
}
