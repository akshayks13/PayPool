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
        className={`${sidebarOpen ? "flex" : "hidden"} fixed inset-y-0 z-40 w-64 max-w-[85vw] flex-col overflow-y-auto border-r border-white/10 bg-ink px-4 py-6 text-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:shrink-0`}
      >
        <div className="flex items-center justify-between gap-2 px-2">
          <Link href={base} aria-label="PayPool workspace">
            <Brand onDark />
          </Link>
          <button
            className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>
        <div className="mx-2 mt-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-teal-400/15 text-sm font-bold text-teal-200">
            {(userName ?? "P").slice(0, 1).toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {userName ?? "PayPool"}
            </p>
            <p className="text-xs text-slate-400">
              {roleLabel[role]} workspace
            </p>
          </div>
        </div>
        <nav aria-label="Workspace" className="mt-6 flex-1 space-y-1">
          {navigation.map((entry) => {
            const Icon = navIcons[entry.segment] ?? House;
            const selected = entry.segment === section;
            return (
              <Link
                key={entry.segment}
                onClick={() => setSidebarOpen(false)}
                href={`${base}${entry.segment ? `/${entry.segment}` : ""}`}
                aria-current={selected ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${selected ? "bg-blue-600 text-white shadow-sm" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
              >
                <Icon size={17} className="shrink-0" />
                {entry.label}
              </Link>
            );
          })}
        </nav>
        <div className="mx-2 mt-5 border-t border-white/10 pt-4 text-xs text-slate-400">
          PayPool · Shared buying power
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur lg:px-8">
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
            <div className="truncate text-sm text-slate-500">
              <span className="hidden sm:inline">{roleLabel[role]} / </span>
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
                className="btn-secondary !py-2 text-sm"
                aria-expanded={roleMenuOpen}
                onClick={() => setRoleMenuOpen((value) => !value)}
              >
                {roleLabel[role]} <ChevronDown size={15} />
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
        <main className="mx-auto max-w-[1440px] p-4 md:p-8">
          {item ? (
            <>
              <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">
                  {item.label}
                </h1>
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
