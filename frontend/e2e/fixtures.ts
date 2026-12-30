import { test as base, expect } from "@playwright/test";
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const backendPath = path.resolve(__dirname, "../../backend");
const healthUrl = "http://127.0.0.1:8100/health";

// Each browser test gets a fresh database. The shared frontend proxy can stay
// running because the backend listens on the same port for every test.
export const test = base.extend<{ isolatedBackend: void }>({
  isolatedBackend: [
    async ({}, use) => {
      const existingServer = await fetch(healthUrl, {
        signal: AbortSignal.timeout(500),
      }).catch(() => null);
      if (existingServer)
        throw new Error("Port 8100 is already occupied by an API server");
      const directory = await mkdtemp(path.join(os.tmpdir(), "paypool-e2e-"));
      const backend = spawn(
        path.join(backendPath, ".venv/bin/python"),
        [
          "-m",
          "uvicorn",
          "app.main:app",
          "--host",
          "127.0.0.1",
          "--port",
          "8100",
        ],
        {
          cwd: backendPath,
          env: {
            ...process.env,
            DATABASE_URL: `sqlite:///${path.join(directory, "test.db")}`,
            PAYPOOL_POSTGIS: "false",
            PAYPOOL_DEMO_MODE: "true",
            PAYPOOL_PAYMENT_PROVIDER: "demo",
            PAYPOOL_LLM_PROVIDER: "deterministic",
            PAYPOOL_AGENT_NARRATOR_PROVIDER: "deterministic",
            PAYPOOL_ENABLE_LEGACY_API: "false",
            PAYPAL_LOGIN_ENABLED: "false",
            PAYPOOL_COOKIE_SECURE: "false",
            PAYPOOL_FRONTEND_URL: "http://localhost:3100",
            ACP_ENABLED: "false",
          },
          stdio: ["ignore", "pipe", "pipe"],
        },
      );
      let output = "";
      let launchError: Error | undefined;
      backend.on("error", (error) => {
        launchError = error;
      });
      for (const stream of [backend.stdout, backend.stderr]) {
        stream.on("data", (chunk) => {
          output = (output + chunk.toString()).slice(-8000);
        });
      }
      const closed = new Promise<void>((resolve) =>
        backend.once("close", () => resolve()),
      );
      try {
        const deadline = Date.now() + 60_000;
        let ready = false;
        while (Date.now() < deadline) {
          if (
            launchError ||
            backend.exitCode !== null ||
            backend.signalCode !== null
          )
            break;
          const response = await fetch(healthUrl, {
            signal: AbortSignal.timeout(500),
          }).catch(() => null);
          if (response?.ok) {
            ready = true;
            break;
          }
          await delay(100);
        }
        if (!ready)
          throw new Error(
            `Test API failed to start: ${launchError?.message ?? output}`,
          );
        await use();
      } finally {
        if (
          backend.exitCode === null &&
          backend.signalCode === null &&
          !launchError
        )
          backend.kill("SIGTERM");
        const timeout = new AbortController();
        try {
          await Promise.race([
            closed,
            delay(5000, undefined, { signal: timeout.signal }).then(() => {
              backend.kill("SIGKILL");
              return closed;
            }),
          ]);
        } finally {
          timeout.abort();
          await rm(directory, { recursive: true, force: true });
        }
      }
    },
    { auto: true, timeout: 90_000 },
  ],
});
export { expect };
