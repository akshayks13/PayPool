"use client";
import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";
import { ArrowRight, Check, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { useSession } from "@/components/providers";
import { request } from "@/lib/http";
type Config = {
  registration_enabled?: boolean;
  demo_mode: boolean;
  paypal_login_enabled: boolean;
  demo_password: string | null;
  payment_provider: string;
  accounts: { id: string; email: string; name: string; roles: string[] }[];
};
export default function LoginPage() {
  const { signIn, loading } = useSession();
  const router = useRouter();
  const [config, setConfig] = useState<Config | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  useEffect(() => {
    request<Config>("/api/v1/config")
      .then(setConfig)
      .catch(() =>
        setError(
          "PayPool is temporarily unavailable. Refresh the page and try again.",
        ),
      );
  }, []);
  async function login(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const user = await signIn(email, password);
      router.push(
        user.roles.length ? `/${user.roles[0].toLowerCase()}` : "/onboarding",
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Sign-in failed");
    } finally {
      setBusy(false);
    }
  }
  return (
    <AuthShell>
      <h1 className="text-[34px] font-semibold leading-tight tracking-[-.055em] text-ink sm:text-[40px]">
        Welcome back.
      </h1>
      <p className="mt-2 text-[15px] leading-6 text-slate-500">
        Sign in to your PayPool workspace.
      </p>
      <form onSubmit={login} className="mt-7 space-y-4">
        <label className="label block">
          Email
          <input
            type="email"
            required
            className="field !py-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            placeholder="you@business.com"
          />
        </label>
        <label className="label block">
          Password
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              required
              className="field !py-3 pr-12"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              placeholder="Enter your password"
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword(!showPassword)}
              className="absolute bottom-1.5 right-1.5 rounded-md p-2 text-slate-500 hover:bg-slate-100"
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </label>
        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-sm text-red-800"
          >
            {error}
          </p>
        )}
        <button
          className="btn-primary w-full !min-h-12"
          disabled={busy || loading || !config}
        >
          {busy ? "Signing in…" : "Sign in"} {!busy && <ArrowRight size={17} />}
        </button>
      </form>
      {config?.paypal_login_enabled && (
        <a
          href="/api/v1/auth/paypal/start"
          className="btn-secondary mt-3 w-full"
        >
          Log in with PayPal sandbox
        </a>
      )}
      {config?.demo_mode && (
        <div className="mt-6 border-t pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-ink">
              Explore a demo workspace
            </h2>
            <span className="rounded-full bg-[#e7f3ed] px-2.5 py-1 text-[11px] font-medium text-[#197456]">
              {config.payment_provider === "demo"
                ? "Simulated payments"
                : "PayPal Sandbox"}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-5 text-slate-500">
            Choose a fictional business to fill the sign-in form.
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2">
            {config.accounts.map((account) => {
              const selected = account.email === email;
              return (
                <button
                  type="button"
                  key={account.id}
                  aria-pressed={selected}
                  className={`flex min-w-0 items-center gap-2.5 rounded-lg border p-2.5 text-left transition ${selected ? "border-blue-400 bg-blue-50" : "bg-white hover:border-blue-300 hover:bg-slate-50"}`}
                  onClick={() => {
                    setEmail(account.email);
                    setPassword(config.demo_password ?? "");
                  }}
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-700">
                    {account.name[0]}
                  </span>
                  <span className="min-w-0 flex-1">
                    <b
                      className="block truncate text-xs font-semibold text-ink"
                      title={account.name}
                    >
                      {account.name}
                    </b>
                    <span className="mt-1 block text-[10px] capitalize text-slate-500">
                      {account.roles.join(", ").toLowerCase()}
                    </span>
                  </span>
                  {selected && (
                    <Check size={14} className="shrink-0 text-blue-700" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
      {config?.registration_enabled && (
        <p className="mt-6 text-center text-sm text-slate-600">
          New to PayPool?{" "}
          <Link
            href="/signup"
            className="font-semibold text-blue-700 hover:underline"
          >
            Create an account
          </Link>
        </p>
      )}
    </AuthShell>
  );
}
