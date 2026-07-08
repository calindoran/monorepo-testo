import type { UserConfig } from 'vite-plus';
import { defineConfig } from 'vite-plus';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import { fileURLToPath } from 'node:url';

const config = {
  // Shared monorepo defaults can be extended with package-level overrides.
  lint: {
    ignorePatterns: ['vite.config.ts'],
    plugins: ['typescript'],
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  fmt: {
    semi: true,
    singleQuote: true,
    ignorePatterns: ['**/routeTree.gen.ts'],
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  plugins: [
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
      routesDirectory: './apps/web/src/routes',
      generatedRouteTree: './apps/web/src/routeTree.gen.ts',
    }),
  ],
} as unknown as UserConfig;

export default defineConfig(config);
