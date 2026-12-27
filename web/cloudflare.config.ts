import { bindings, defineConfig } from "cf/config";

// Secrets on the Worker: PLUGGIE_TOKEN, SESSION_SECRET, TURNSTILE_SECRET, CRON_SECRET.
export default defineConfig({
  worker: {
    name: "hearth-crm",
    compatibilityDate: "2026-08-01",
    entrypoint: "src/worker.ts",
    env: {
      PLUGGIE_API_URL: bindings.text("https://pluggie.app"),
      PLUGGIE_ENVIRONMENT_ID: bindings.text("31c6ab49-cd2a-461d-bc6c-5f52c85ce7b9"),
      TURNSTILE_SITE_KEY: bindings.text("1x00000000000000000000AA"),
    },
  },
});
