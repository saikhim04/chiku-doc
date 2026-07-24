import { defineConfig } from 'vitepress'

// Dokku-style: minimal chrome, single top nav, footer with just copyright + repo.
// Sidebar is scoped to /guide/ so the landing page stays uncluttered.
export default defineConfig({
  base: '/chiku-doc/',
  title: 'Chiku',
  titleTemplate: ':title — Chiku',
  description:
    'Kubernetes is deadly if you prepare it wrong, a delicacy when done right. Chiku is your licensed chef.',

  head: [
    // 🌟 1. เปลี่ยนตรงนี้: ใช้โค้ดอิโมจิสำหรับแสดงบนแท็บเบราว์เซอร์
    ['link', { rel: 'icon', href: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🐡</text></svg>' }],
    ['meta', { name: 'theme-color', content: '#22c55e' }],
    // Inter font — Dokku uses a similar humanist sans; system font stack
    // is the fallback so the site still renders instantly if the CDN blips.
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap',
      },
    ],
  ],

  cleanUrls: true,
  lastUpdated: false,

  themeConfig: {
    // 🌟 2. เปลี่ยนตรงนี้: ใช้โค้ดอิโมจิสำหรับแสดงโลโก้บนแถบ Navbar (ข้างชื่อเว็บ)
    logo: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🐡</text></svg>',
    siteTitle: 'Chiku',

    nav: [
      { text: 'Docs', link: '/guide/getting-started' },
      { text: 'CLI', link: '/guide/cli' },
      { text: 'GitHub', link: 'https://github.com/chiku-sh/chiku' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Install', link: '/guide/getting-started' },
            { text: 'Your First Deploy', link: '/guide/first-deploy' },
          ],
        },
        {
          text: 'Reference',
          items: [{ text: 'CLI Commands', link: '/guide/cli' }],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/chiku-sh/chiku' },
    ],

    footer: {
      message: 'Released under the MIT License.',
      copyright: '© 2026 Chiku contributors',
    },

    search: { provider: 'local' },
  },
})