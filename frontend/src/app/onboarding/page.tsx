"use client";
import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";
import { useSession } from "@/components/providers";
import { SellerApplicationPanel } from "@/components/business-profile";

export default function Onboarding() {
  const { user, loading, signOut } = useSession();
  if (loading)
    return (
      <main className="grid min-h-screen place-items-center">
        Loading your account…
      </main>
    );
  return (
    <AuthShell>
      <h1 className="text-[34px] font-semibold leading-tight tracking-[-.055em] text-ink">
        Your PayPool account
      </h1>
      <p className="mt-4 text-sm leading-7 text-slate-600">
        {!user
          ? "Sign in to set up your buying workspace."
          : user.roles.length
            ? "Complete your business name and delivery location before requesting a supplier offer."
            : "Your identity is confirmed. An administrator must grant your business a role before this workspace can open."}
      </p>
      <div className="mt-5 flex gap-3">
        {user?.roles.length ? (
          <Link
            className="btn-primary"
            href={
              user.roles[0] === "DRIVER"
                ? "/driver/profile"
                : user.roles[0] === "ADMIN"
                  ? "/admin"
                  : `/${user.roles[0].toLowerCase()}/settings`
            }
          >
            {user.roles[0] === "ADMIN"
              ? "Open workspace"
              : "Complete business profile"}
          </Link>
        ) : !user ? (
          <Link href="/login" className="btn-primary">
            Sign in
          </Link>
        ) : null}
        {user && (
          <button className="btn-secondary" onClick={() => signOut()}>
            Sign out
          </button>
        )}
      </div>
      {user && (
        <div className="mt-6">
          <SellerApplicationPanel user={user} />
        </div>
      )}
    </AuthShell>
  );
}
