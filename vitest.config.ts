import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    testTimeout: 20_000, // the whole home page is drawn in some tests; 5 seconds are too short on a busy computer
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
