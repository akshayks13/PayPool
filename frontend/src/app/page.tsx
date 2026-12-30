import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  PackageCheck,
  ShieldCheck,
  Truck,
  Users,
} from "lucide-react";
import { Brand } from "@/components/brand";

const steps = [
  {
    icon: PackageCheck,
    title: "Tell us what you need",
    text: "Describe the products, delivery date and maximum price your shop can pay.",
  },
  {
    icon: Users,
    title: "Combine nearby demand",
    text: "Compare supplier offers and unlock volume pricing with a shared delivery run.",
  },
  {
    icon: ShieldCheck,
    title: "Approve your own order",
    text: "Review your exact allocation, authorize your payment and track delivery.",
  },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-sand">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-5 md:px-10">
        <Link href="/" aria-label="PayPool home">
          <Brand />
        </Link>
        <div className="flex items-center gap-4">
          <a
            href="#how-it-works"
            className="hidden text-sm font-semibold text-slate-600 hover:text-blue-700 sm:inline"
          >
            How it works
          </a>
          <Link className="btn-secondary text-sm" href="/login">
            Sign in <ArrowRight size={16} />
          </Link>
        </div>
      </nav>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-10 md:px-10 lg:grid-cols-[1fr_0.92fr] lg:py-20">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-sm font-semibold text-teal-800">
            <Users size={16} /> Wholesale buying for independent shops
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-ink sm:text-5xl xl:text-6xl">
            Buy together.
            <br />
            <span className="text-blue-700">Keep control of every order.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            PayPool connects nearby retailers with suppliers to unlock wholesale
            pricing, share delivery costs and approve purchases individually.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link className="btn-primary !px-6" href="/login">
              Explore PayPool <ArrowRight size={18} />
            </Link>
            <a className="btn-secondary !px-6" href="#how-it-works">
              How it works
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="text-teal-700" size={16} /> AI-assisted
              discovery
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="text-teal-700" size={16} /> Individual
              PayPal approval
            </span>
          </div>
        </div>
        <div className="relative rounded-[2rem] bg-gradient-to-br from-[#12253b] via-[#16445f] to-[#147f82] p-5 shadow-xl sm:p-8">
          <div className="mb-5 flex items-center gap-3 text-white">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15">
              <Truck size={23} />
            </span>
            <div>
              <p className="font-semibold">A shared order, made simple</p>
              <p className="text-xs text-teal-100">
                Illustrative rice delivery
              </p>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-lg sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Group purchase
                </p>
                <h2 className="mt-1 text-xl font-bold text-ink">
                  Sona Masoori rice
                </h2>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                Quote ready
              </span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {["GreenMart", "Corner Store", "Fresh Basket"].map((name) => (
                <div
                  className="rounded-xl border bg-slate-50 p-2 text-center sm:p-3"
                  key={name}
                >
                  <div className="mx-auto grid h-8 w-8 place-items-center rounded-lg bg-blue-100 text-blue-700">
                    <Users size={17} />
                  </div>
                  <p className="mt-2 text-xs font-semibold">{name}</p>
                  <p className="text-sm font-bold text-ink">30 kg</p>
                </div>
              ))}
            </div>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-full rounded-full bg-teal-500" />
            </div>
            <div className="mt-2 flex justify-between text-xs text-slate-500">
              <span>90 kg combined</span>
              <span>Wholesale tier unlocked</span>
            </div>
            <div className="mt-5 flex flex-wrap items-end justify-between gap-3 rounded-xl bg-blue-50 p-4">
              <div>
                <p className="text-sm font-medium text-slate-600">
                  Each shop pays
                </p>
                <p className="mt-1 text-3xl font-bold text-ink">
                  $48
                  <span className="text-base font-medium text-slate-500">
                    .00
                  </span>
                </p>
              </div>
              <div className="text-right text-sm">
                <p className="font-bold text-teal-800">$1.60/kg delivered</p>
                <p className="text-xs text-slate-500">
                  Within the $1.70 ceiling
                </p>
              </div>
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-600">
              <ShieldCheck size={16} className="text-teal-700" /> Each buyer
              reviews and approves their own allocation.
            </p>
          </div>
        </div>
      </section>
      <section
        id="how-it-works"
        className="border-t bg-white px-5 py-12 md:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold tracking-tight text-ink">
            From buying request to delivery
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }) => (
              <article className="card" key={title}>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-700">
                  <Icon size={23} />
                </span>
                <h3 className="mt-4 font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <footer className="border-t bg-white px-5 py-6 text-center text-sm text-slate-500">
        PayPool · Shared buying power. Individual payment control.
      </footer>
    </main>
  );
}
