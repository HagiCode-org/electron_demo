import { defineConfig, lazyPlugins } from "vite-plus"
import react from "@vitejs/plugin-react"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DEV_SERVER_HOST = "127.0.0.1"
const DEV_SERVER_PORT = 36612

export default defineConfig({
  fmt: { semi: false, printWidth: 200, ignorePatterns: ["**/*.md", "**/*.json", "**/*.toml", "**/*.jsonc", "**/*.html", "**/*.yaml", "**/*.yml", "pnpm-lock.yaml"] },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true },
  },
  plugins: lazyPlugins(() => [react()]),
  base: "./",
  root: path.resolve(__dirname, "./src/renderer"),
  build: {
    outDir: path.resolve(__dirname, "dist/renderer"),
    emptyOutDir: true,
    assetsDir: "assets",
  },
  server: {
    host: DEV_SERVER_HOST,
    port: DEV_SERVER_PORT,
    strictPort: true,
  },
})
