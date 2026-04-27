import { defineConfig } from "astro/config";
import qwik from "@qwik.dev/astro";

export default defineConfig({
  site: "https://grammy.dev",
  integrations: [
    qwik(),
  ],
});
