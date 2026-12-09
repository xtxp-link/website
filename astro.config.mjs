// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeGalaxy from 'starlight-theme-galaxy';

export default defineConfig({
  site: 'https://xtxp.link',
  redirects: { '/spec/branches/': '/spec/sessions/' },
  integrations: [
    starlight({
      plugins: [starlightThemeGalaxy()],
      title: 'XTXP',
      description:
        'A draft specification for collaborative, branchable editing of XML documents, from Inkscape to a browser with no JavaScript.',
      favicon: '/favicon.svg',
      head: [
        { tag: 'link', attrs: { rel: 'alternate icon', href: '/favicon.ico', sizes: '32x32' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
      ],
      components: {
        Hero: './src/components/Hero.astro',
        SiteTitle: './src/components/SiteTitle.astro',
        Pagination: './src/components/Pagination.astro',
      },
      customCss: ['./src/styles/theme.css', './src/styles/logo.generated.css', './src/styles/custom.css'],
      lastUpdated: false,
      head: [
        { tag: 'script', attrs: { type: 'module', src: '/scripts/sidebar-reveal.js' } },
        // Link previews (Slack, social sites, chat apps): one site-wide image, rendered by scripts/social/render.mjs.
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://xtxp.link/social-card.png?v=5' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'The XTXP logo above the words XML to XML Protocol, and xtxp.link.' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://xtxp.link/social-card.png?v=5' } },
      ],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'What is XTXP?', slug: 'overview/what-is-xtxp' },
            { label: 'Try it', slug: 'try-it' },
            { label: 'Use cases', slug: 'overview/use-cases' },
            { label: 'North star: the read-write web', slug: 'overview/north-star' },
            { label: 'Architecture', slug: 'overview/architecture' },
            { label: 'Glossary', slug: 'overview/glossary' },
          ],
        },
        {
          label: 'Specification',
          badge: { text: 'Draft', variant: 'default' },
          items: [
            { label: 'The Math', slug: 'spec/math' },
            { label: 'The Wire', slug: 'spec/wire' },
            { label: 'Identity and access', slug: 'spec/identity' },
            { label: 'Sessions and history', slug: 'spec/sessions' },
            { label: 'Views: onion skin and redline', slug: 'spec/views' },
            { label: 'The browser as client', slug: 'spec/browser' },
            { label: 'Addressing and discovery', slug: 'spec/addressing' },
            { label: 'The muppet disco', slug: 'spec/disco' },
            { label: 'Live web branching', slug: 'spec/web-overlay' },
          ],
        },
        {
          label: 'Building it',
          items: [
            { label: 'Verification', slug: 'build/verification' },
            { label: 'Milestones', slug: 'build/milestones' },
            { label: 'Report: M1-y-sweet', slug: 'build/m1-y-sweet-report' },
            { label: 'Report: Android', slug: 'build/android-report' },
            { label: 'Report: Inkscape to browser', slug: 'build/inkscape-browser-report' },
            { label: 'Team model', slug: 'build/team' },
            { label: 'Inkscape: Inkboard XTXP', slug: 'build/inkscape-fork' },
          ],
        },
        {
          label: 'Contribute',
          items: [
            { label: 'Repositories', slug: 'contribute/repositories' },
            { label: 'Licences', slug: 'contribute/licences' },
          ],
        },
        {
          label: 'Brand',
          items: [
            { label: 'Names and marks', slug: 'brand/names' },
            { label: 'The logo', slug: 'brand/logo' },
          ],
        },
        {
          label: 'Discussion',
          items: [
            { label: 'Decision log', slug: 'discussion/decisions' },
            { label: 'Open questions', slug: 'discussion/open-questions' },
            { label: 'Prior art', slug: 'discussion/prior-art' },
            { label: 'Diagram index', slug: 'discussion/diagrams' },
          ],
        },
      ],
    }),
  ],
});
