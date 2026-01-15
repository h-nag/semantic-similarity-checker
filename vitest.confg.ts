// vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    setupFiles: ['./src/test-utils/index.ts'], // ここで読み込む
    testTimeout: 10000, // APIコールがあるため長めに設定
  },
});