import { mergeConfig, defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import viteConfig from './vite.config';

export default mergeConfig(
  {
    ...viteConfig,
    plugins: [
      react({ fastRefresh: false }),
      ...(viteConfig.plugins?.slice(1) ?? []),
    ],
  },
  defineConfig({
    test: {
      environment: 'jsdom',
      environmentOptions: {
        jsdom: {
          url: 'http://localhost',
        },
      },
      setupFiles: ['./src/testSetup.ts'],
      clearMocks: true,
    },
  }),
);
