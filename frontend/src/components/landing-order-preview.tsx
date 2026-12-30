"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  Check,
  Package,
  ShieldCheck,
  Store,
  Truck,
} from "lucide-react";

const shops = ["GreenMart", "Corner Store", "Fresh Basket"];

export function LandingOrderPreview() {
  const [buyerCount, setBuyerCount] = useState(3);
  const quantity = buyerCount * 30;
  const unitPrice = buyerCount === 1 ? 1.8 : 1.5;
  const sharedFreight = (6 + buyerCount) / buyerCount;
  const total = unitPrice * 30 + sharedFreight;
  const savings = 61 - total;
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-float">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-7">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700">
            <Package size={20} />
          </span>
          <div>
            <p className="font-semibold text-ink">Shared order calculator</p>
            <p className="text-xs text-slate-500">
              Illustrative supplier pricing
            </p>
          </div>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" /> Interactive
          example
        </span>
      </div>
      <div className="grid lg:grid-cols-[1.12fr_.88fr]">
        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold text-ink">
                Sona Masoori rice
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                30 kg per shop · South Bengaluru
              </p>
            </div>
            <span className="flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium text-slate-600">
              USD
            </span>
          </div>
          <div className="mt-7">
            <p className="text-[13px] font-medium text-slate-700">
              Number of participating shops
            </p>
            <div className="mt-2 flex rounded-lg border bg-slate-50 p-1">
              {[1, 2, 3].map((count) => (
                <button
                  type="button"
                  key={count}
                  aria-pressed={buyerCount === count}
                  onClick={() => setBuyerCount(count)}
                  className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition ${buyerCount === count ? "border border-slate-200 bg-white text-blue-700 shadow-sm" : "border border-transparent text-slate-500 hover:text-ink"}`}
                >
                  {count} {count === 1 ? "shop" : "shops"}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-5 space-y-2.5">
            {shops.map((name, index) => (
              <div
                key={name}
                className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 transition ${index < buyerCount ? "bg-white" : "border-dashed bg-slate-50/70 opacity-55"}`}
              >
                <span
                  className={`grid h-8 w-8 place-items-center rounded-lg ${index < buyerCount ? "bg-[#e5f3ec] text-[#197456]" : "bg-slate-100 text-slate-400"}`}
                >
                  <Store size={16} />
                </span>
                <span className="flex-1 text-sm font-medium">{name}</span>
                <span className="text-sm tabular-nums text-slate-500">
                  {index < buyerCount ? "30 kg" : "Awaiting"}
                </span>
                {index < buyerCount && (
                  <Check size={17} className="text-emerald-700" />
                )}
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between text-xs">
            <span className="text-slate-500">{quantity} kg combined</span>
            <span
              className={`font-medium ${buyerCount > 1 ? "text-emerald-700" : "text-amber-800"}`}
            >
              {buyerCount > 1
                ? "Wholesale tier unlocked"
                : "60 kg tier minimum"}
            </span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-[#2a9d7c] transition-all duration-300"
              style={{ width: `${Math.min(quantity / 60, 1) * 100}%` }}
            />
          </div>
        </div>
        <div className="border-t bg-[#f7f8f5] p-5 sm:p-7 lg:border-l lg:border-t-0">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-semibold text-ink">Your estimated total</h3>
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${buyerCount > 1 ? "bg-[#e0f1e7] text-[#197456]" : "bg-amber-50 text-amber-800"}`}
            >
              {buyerCount > 1 ? "Within limit" : "Above limit"}
            </span>
          </div>
          <div className="mt-5 flex flex-wrap items-baseline gap-2">
            <span className="text-5xl font-semibold tracking-[-.065em] text-ink tabular-nums">
              ${total.toFixed(2)}
            </span>
            <span className="text-sm text-slate-500">per shop</span>
          </div>
          {savings > 0 && (
            <p className="mt-2 flex items-center gap-1 text-sm font-medium text-[#197456]">
              <ArrowDownRight size={16} /> ${savings.toFixed(2)} less than the
              standalone estimate
            </p>
          )}
          <dl className="mt-7 space-y-3 border-t pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">
                Goods · 30 kg × ${unitPrice.toFixed(2)}
              </dt>
              <dd className="font-medium tabular-nums">
                ${(unitPrice * 30).toFixed(2)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Shared delivery</dt>
              <dd className="font-medium tabular-nums">
                ${sharedFreight.toFixed(2)}
              </dd>
            </div>
            <div className="flex justify-between border-t pt-3">
              <dt className="font-medium">Delivered unit price</dt>
              <dd className="font-semibold tabular-nums">
                ${(total / 30).toFixed(2)}/kg
              </dd>
            </div>
          </dl>
          <div className="mt-5 flex gap-2 rounded-lg border border-[#d7e6de] bg-white p-3 text-xs leading-5 text-slate-600">
            <ShieldCheck className="mt-0.5 shrink-0 text-[#197456]" size={17} />
            <span>
              Buyer ceiling: $1.70/kg. Each buyer approves the exact final quote
              before payment.
            </span>
          </div>
          <p className="mt-3 flex gap-2 text-xs leading-5 text-slate-500">
            <Truck size={15} className="mt-0.5 shrink-0" /> Actual availability,
            delivery minimums and allocations are checked by PayPool.
          </p>
        </div>
      </div>
    </div>
  );
}
