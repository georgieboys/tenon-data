import { defineConfig } from "vitest/config";

// Most tests load the full catalogue (~36k files). Running files one at a time
// keeps them from fighting over CPU on CI runners, and the generous timeout
// absorbs slow runners. Every Studio merge waits on this suite.
export default defineConfig({
  test: {
    fileParallelism: false,
    testTimeout: 300_000,
    hookTimeout: 300_000,
  },
});
