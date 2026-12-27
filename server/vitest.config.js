import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    reporters: ["tree"],
    env: {
      JWT_SECRET_KEY:
        "fd1c4aa6bad9f0ff4ec53d739ac441355d6d3d7bf253ffe43c1be5e73eac364c",
      JWT_EXPIRES_IN: "7d",
    },
    setupFiles: ["./tests/setup.js"],
    testTimeout: 15000,
    hookTimeout: 60000,
  },
});
