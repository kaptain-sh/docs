import { defineConfig } from '@rspress/core';

export default defineConfig({
  root: 'docs',
  lang: 'en',
  title: 'Kaptain',
  description: 'Documentation for Kaptain, an open source Kubernetes node autoscaler written in Rust.',
  siteOrigin: process.env.SITE_ORIGIN,
  base: process.env.BASE_PATH ?? '/',
  ssg: true,
  sitemap: true,
  llms: true,
  themeConfig: {
    darkMode: 'light',
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/kaptain-sh/kaptain',
      },
    ],
  },
});
