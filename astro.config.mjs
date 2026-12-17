import { defineConfig } from 'astro/config';

export default defineConfig({
  // Used for sharing links. Vercel supplies the live address, including a custom domain if one is added.
  site: `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'ascend-gym-sample.vercel.app'}`,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
