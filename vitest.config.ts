import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Testing Library cleans up after each test only when globals exist.
    globals: true,
  },
});
