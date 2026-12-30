"use client";

import Link from "next/link";
import { Brand } from "@/components/brand";
import {
  ArrowLeft,
  Bell,
  BookOpen,
  Bot,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
  ChevronRight,
  LogOut,
  ClipboardList,
  FileText,
  House,
  Layers,
  MapPin,
  Menu,
  Package,
  Receipt,
  Settings,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Upload,
  Users,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useSession } from "@/components/providers";
import { navByRole, roleLabel, roles, type Role } from "@/lib/roles";
import { CommerceWorkspace } from "@/components/commerce-workspace";

const navIcons: Record<string, LucideIcon> = {
  "": House,
  procurement: Bot,
  catalog: Package,
  requests: ClipboardList,
  "standing-orders": CalendarDays,
  offers: Wallet,
  pools: Users,
  orders: ShoppingCart,
  receipts: Receipt,
  notifications: Bell,
  "agent-access": ShieldCheck,
  settings: Settings,
  "upload-products": Upload,
  "product-feed": Layers,
  inventory: Package,
  pricing: Wallet,
  "service-areas": MapPin,
  fleet: Truck,
  dispatch: Truck,
  stops: MapPin,
  pod: ClipboardList,
  exceptions: ShieldAlert,
  completed: BookOpen,
  profile: Settings,
  users: Users,
  "seller-verification": ShieldCheck,
  operations: Layers,
  integrations: Wallet,
  audit: FileText,
  jobs: ClipboardList,
  environment: ChartNoAxesCombined,
};

const groupStarts: Record<Role, Record<string, string>> = {
  RETAILER: {
    procurement: "Buying",
    orders: "Orders & payments",
    notifications: "Account",
  },
  SELLER: {
    catalog: "Catalog & inventory",
    offers: "Sales & fulfillment",
    notifications: "Account",
  },
  DRIVER: { stops: "Delivery", notifications: "Account" },
  ADMIN: {
    users: "Management",
    integrations: "Operations",
    notifications: "Account",
  },
};

const pageDescriptions: Record<string, string> = {
  procurement:
    "Compare supplier offers using your product and delivered-price requirements.",
  catalog: "Explore available products and wholesale price tiers.",
  pools: "Review shared demand, delivery costs and exact group allocations.",
  orders: "Track approved purchases, payment status and delivery evidence.",
  receipts: "View and reconcile receipts for your orders.",
  dispatch: "Review cleared runs and send authorized deliveries.",
  pod: "Record delivery quantities, recipient acknowledgement and photo evidence.",
  jobs: "Monitor scheduled work and recover failed events.",
  integrations: "Monitor authorization, capture and payment activity.",
  exceptions: "Review deliveries or payments that require attention.",
};

function isRole(value: string): value is Role {
  return (roles as readonly string[]).includes(value);
}

export function PortalShell({
  routeRole,
  section,
}: {
  routeRole: string;
  section: string;
}) {
  const {
    roles: grantedRoles,
    setActiveRole,
    isPreview,
    userName,
    signOut,
    loading,
  } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSidebarOpen(false);
        setRoleMenuOpen(false);
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  useEffect(() => {
    setSidebarOpen(false);
    setRoleMenuOpen(false);
  }, [routeRole, section]);

  const roleCandidate = routeRole.toUpperCase();
  if (loading)
    return (
      <main
        className="grid min-h-screen place-items-center text-slate-500"
        role="status"
      >
        Restoring your workspace…
      </main>
    );
  if (!isRole(roleCandidate) || !grantedRoles.includes(roleCandidate))
    return <PermissionState isPreview={isPreview} />;
  const role = roleCandidate;
  const navigation = navByRole[role];
  const item = navigation.find((entry) => entry.segment === section);
  const base = `/${role.toLowerCase()}`;
  return (
    <div className="min-h-screen bg-sand lg:flex">
      {sidebarOpen && (
        <button
          aria-label="Dismiss navigation"
          className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside
        id="workspace-navigation"
        className={`${sidebarOpen ? "flex" : "hidden"} workspace-nav fixed inset-y-0 z-40 w-[252px] max-w-[88vw] flex-col overflow-y-auto border-r border-slate-200 bg-[#fbfcfd] px-3.5 py-5 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:shrink-0`}
      >
        <div className="flex items-center justify-between gap-2 px-2">
          <Link href={base} aria-label="PayPool workspace">
            <Brand />
          </Link>
          <button
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>
        <div className="mx-0.5 mt-6 flex items-center gap-2.5 rounded-xl border bg-white px-3 py-3 shadow-panel">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#e9eef9] text-sm font-semibold text-blue-800">
            {(userName ?? "P").slice(0, 1).toUpperCase()}
          </span>
          <div className="min-w-0">
            <p
              className="truncate text-[13px] font-semibold text-ink"
              title={userName ?? "PayPool"}
            >
              {userName ?? "PayPool"}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              {roleLabel[role]} workspace
            </p>
          </div>
        </div>
        <nav aria-label="Workspace" className="mt-5 flex-1 space-y-0.5">
          {navigation.map((entry) => {
            const Icon = navIcons[entry.segment] ?? House;
            const selected = entry.segment === section;
            return (
              <div key={entry.segment}>
                {groupStarts[role][entry.segment] && (
                  <p className="mb-1 mt-4 px-3 text-[10px] font-semibold uppercase tracking-[.09em] text-slate-500">
                    {groupStarts[role][entry.segment]}
                  </p>
                )}
                <Link
                  onClick={() => setSidebarOpen(false)}
                  href={`${base}${entry.segment ? `/${entry.segment}` : ""}`}
                  aria-current={selected ? "page" : undefined}
                  className={`group relative flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] transition ${selected ? "bg-[#e9eefb] font-semibold text-blue-800" : "font-medium text-slate-600 hover:bg-slate-100 hover:text-ink"}`}
                >
                  <Icon
                    size={17}
                    strokeWidth={selected ? 2 : 1.7}
                    className={`shrink-0 ${selected ? "text-blue-700" : "text-slate-500"}`}
                  />
                  <span className="min-w-0 flex-1">{entry.label}</span>
                  {selected && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-blue-600"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </div>
            );
          })}
        </nav>
        <div className="mt-5 border-t px-2 pt-3">
          <button
            onClick={signOut}
            className="flex w-full items-center gap-2.5 rounded-lg p-2 text-[13px] font-medium text-slate-500 hover:bg-slate-100 hover:text-ink"
          >
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[60px] items-center justify-between gap-3 border-b border-slate-200/80 bg-[#fbfcfd]/95 px-4 backdrop-blur lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
              aria-controls="workspace-navigation"
              aria-expanded={sidebarOpen}
            >
              <Menu size={22} />
            </button>
            <div className="flex min-w-0 items-center gap-2 truncate text-[13px] text-slate-500">
              <span className="hidden sm:inline">{roleLabel[role]}</span>
              <ChevronRight
                size={13}
                className="hidden shrink-0 text-slate-400 sm:block"
              />
              <span className="font-semibold text-slate-800">
                {item?.label ?? "Page unavailable"}
              </span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={`${base}/notifications`}
              className="rounded-lg p-2.5 text-slate-600 hover:bg-slate-100"
              aria-label="Notifications"
            >
              <Bell size={19} />
            </Link>
            <div className="relative">
              <button
                className="flex min-h-9 items-center gap-2 rounded-lg border bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-panel hover:bg-slate-50"
                aria-expanded={roleMenuOpen}
                onClick={() => setRoleMenuOpen((value) => !value)}
              >
                <span className="grid h-5 w-5 place-items-center rounded-md bg-blue-50 text-[10px] font-semibold text-blue-700">
                  {roleLabel[role][0]}
                </span>{" "}
                {roleLabel[role]} <ChevronDown size={14} />
              </button>
              {roleMenuOpen && (
                <>
                  <button
                    tabIndex={-1}
                    aria-label="Close account menu"
                    className="fixed inset-0 cursor-default"
                    onClick={() => setRoleMenuOpen(false)}
                  />
                  <div className="absolute right-0 z-10 mt-2 w-52 rounded-xl border bg-white p-1 shadow-panel">
                    <p className="truncate px-3 py-2 text-xs text-slate-500">
                      {userName ?? "Local user"}
                    </p>
                    {grantedRoles.map((availableRole) => (
                      <Link
                        key={availableRole}
                        href={`/${availableRole.toLowerCase()}`}
                        onClick={() => {
                          setActiveRole(availableRole);
                          setRoleMenuOpen(false);
                        }}
                        className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-100"
                      >
                        {roleLabel[availableRole]}
                      </Link>
                    ))}
                    <button
                      className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-700 hover:bg-red-50"
                      onClick={signOut}
                    >
                      Sign out
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] p-4 md:px-8 md:py-7 xl:px-10">
          {item ? (
            <>
              <div className="mb-5">
                <h1 className="text-[27px] font-semibold leading-tight tracking-[-.045em] text-ink md:text-[32px]">
                  {!section && role !== "DRIVER" && role !== "ADMIN"
                    ? "Overview"
                    : item.label}
                </h1>
                {pageDescriptions[section] && (
                  <p className="mt-1.5 max-w-3xl text-[13px] leading-5 text-slate-500">
                    {pageDescriptions[section]}
                  </p>
                )}
              </div>
              <CommerceWorkspace
                key={`${role}/${section}`}
                role={role}
                section={section}
              />
            </>
          ) : (
            <section className="card max-w-lg">
              <h1 className="text-2xl font-bold">Page unavailable</h1>
              <p className="mt-3 text-slate-600">
                Choose an available page from your workspace navigation.
              </p>
              <Link href={base} className="btn-primary mt-5">
                <ArrowLeft size={16} /> Back to workspace
              </Link>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

function PermissionState({ isPreview }: { isPreview: boolean }) {
  return (
    <main className="grid min-h-screen place-items-center p-6">
      <section className="card max-w-lg text-center">
        <ShieldAlert className="mx-auto text-amber-600" size={36} />
        <h1 className="mt-4 text-2xl font-bold">
          This workspace is unavailable
        </h1>
        <p className="mt-3 text-slate-600">
          {isPreview
            ? "This role is not granted to your demo account."
            : "Sign in to a backend-authorized PayPool role to access this workspace."}
        </p>
        <Link href="/login" className="btn-primary mt-6">
          Return to sign in
        </Link>
      </section>
    </main>
  );
}
