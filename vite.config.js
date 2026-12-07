import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { resolve } from "path";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isUserOrOrganizationSite = repository?.toLowerCase().endsWith(".github.io");
const base =
  process.env.GITHUB_ACTIONS === "true" &&
  repository &&
  !isUserOrOrganizationSite
    ? `/${repository}/`
    : "/";

export default defineConfig({
  logLevel: "error",

  base,

  plugins: [react()],

  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "./src"),
    },
  },
});
