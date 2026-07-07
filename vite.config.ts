import { defineConfig } from 'vite-plus';

export default defineConfig({
  // Shared monorepo defaults can be extended with package-level overrides.
  lint: {
    plugins: ['typescript'],
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  fmt: {
    semi: true,
    singleQuote: true,
  },
});
