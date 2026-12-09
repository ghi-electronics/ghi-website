import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/ghielec/',
    path: 'M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.408.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z',
  },
  {
    name: 'Twitter',
    href: 'https://www.twitter.com/GHIElectronics',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/ghielectronics/',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.063 2.063 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@GHIElectronics',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/ghielectronics/',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/ghi-electronics',
    path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
];

const socialIconsHtml = `<div class="footer-social-icons">${socialLinks
  .map(
    (s) =>
      `<a href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${s.name}"><svg viewBox="0 0 24 24" role="img" aria-hidden="true"><path d="${s.path}"/></svg></a>`,
  )
  .join('')}</div><a class="footer-newsletter-link" href="/newsletter/">Subscribe to newsletter →</a>`;

// Site-wide certification mark; links to the certificate details on the Policies page.
const isoBadgeHtml = `<a class="footer-iso-badge" href="/policies/#quality" aria-label="ISO 9001:2015 certified quality management system. View certificate."><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg><span><strong>ISO 9001:2015</strong><small>Certified QMS</small></span></a>`;

const config: Config = {
  title: 'GHI Electronics',
  tagline: 'Embedded systems for makers and engineers',
  favicon: 'img/favicon.png',

  future: {
    v4: true,
  },

  url: 'https://www.ghielectronics.com',
  baseUrl: '/',

  organizationName: 'ghi-electronics',
  projectName: 'ghi-website',

  onBrokenLinks: 'throw',

  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'algolia-site-verification',
        content: '8E03244EB419C28C',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'GHI Electronics',
        legalName: 'GHI Electronics, LLC',
        url: 'https://www.ghielectronics.com',
        logo: 'https://www.ghielectronics.com/img/ghi-logo.png',
        description:
          'GHI Electronics builds TinyCLR — a royalty-free .NET runtime for embedded products — running on the SITCore family of secure ARM microcontrollers. Customers write C# in Visual Studio or VS Code and deploy across chipsets, modules, single-board computers, and dev boards designed and manufactured in the USA.',
        foundingDate: '2004',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'US',
          addressRegion: 'MI',
        },
        sameAs: [
          'https://github.com/ghi-electronics',
          'https://www.facebook.com/ghielec/',
          'https://www.twitter.com/GHIElectronics',
          'https://www.linkedin.com/company/ghielectronics/',
          'https://www.youtube.com/@GHIElectronics',
          'https://www.instagram.com/ghielectronics/',
        ],
      }),
    },
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'GHI Electronics',
        url: 'https://www.ghielectronics.com',
        description:
          'Build embedded products in C# and .NET on ARM microcontrollers. TinyCLR runtime, SITCore secure hardware, royalty-free, designed and manufactured in the USA.',
        publisher: {
          '@type': 'Organization',
          name: 'GHI Electronics',
        },
      }),
    },
  ],

  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Play:wght@400;700&display=swap',
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'tinyclr',
        path: 'docs/tinyclr',
        routeBasePath: 'docs/tinyclr',
        sidebarPath: './sidebars-tinyclr.ts',
        editUrl: 'https://github.com/ghi-electronics/ghi-website/tree/main/',
        numberPrefixParser: false,
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'endpoint',
        path: 'docs/endpoint',
        routeBasePath: 'docs/endpoint',
        sidebarPath: './sidebars-endpoint.ts',
        editUrl: 'https://github.com/ghi-electronics/ghi-website/tree/main/',
      },
    ],
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en'],
        indexPages: true,
        indexBlog: false,
        docsRouteBasePath: ['docs/tinyclr', 'docs/endpoint'],
        docsPluginIdForPreferredVersion: 'tinyclr',
        fuzzyMatchingDistance: 0,
        searchBarShortcutHint: false,
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        ...(process.env.NODE_ENV === 'production' && {
          gtag: {
            trackingID: 'G-C6ETSS107S',
            anonymizeIP: true,
          },
        }),
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/ghielectronics-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
      },
    },
    navbar: {
      title: '',
      logo: {
        alt: 'GHI Electronics',
        src: 'img/ghi-logo.png',
        href: '/',
      },
      items: [
        {
          label: 'Products',
          position: 'left',
          items: [
            {label: 'TinyCLR', to: '/tinyclr/'},
            {label: 'Endpoint', to: '/endpoint/'},
            {label: 'DUELink', to: '/duelink/'},
            {type: 'html', value: '<div class="dropdown__divider"></div>'},
            {label: 'Longevity', to: '/longevity/'},
            {label: 'Showcase', to: '/showcase/'},
          ],
        },
        {
          label: 'Services',
          position: 'left',
          items: [
            {label: 'Engineering', to: '/engineering/'},
            {label: 'Manufacturing', to: '/manufacturing/'},
          ],
        },
        {
          label: 'Developers',
          position: 'left',
          items: [
            {label: 'Hub', to: '/developers/'},
            {label: 'Documentation', to: '/docs/'},
          ],
        },
        {
          label: 'Company',
          position: 'left',
          items: [
            {label: 'News', to: '/news/'},
            {label: 'Distributors', to: '/distributors/'},
            {label: 'Social Responsibility', to: '/social-responsibility/'},
            {label: 'About Us', to: '/company/'},
          ],
        },
        {
          type: 'search',
          position: 'right',
        },
        {
          label: 'Contact',
          to: '/contact/',
          position: 'right',
          className: 'navbar__cta',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Products',
          items: [
            {label: 'TinyCLR', to: '/tinyclr/'},
            {label: 'Endpoint', to: '/endpoint/'},
            {label: 'DUELink', to: '/duelink/'},
            {label: 'Showcase', to: '/showcase/'},
            {label: 'Longevity', to: '/longevity/'},
          ],
        },
        {
          title: 'Company',
          items: [
            {label: 'About Us', to: '/company/'},
            {label: 'News', to: '/news/'},
            {label: 'Contact Us', to: '/contact/'},
            {label: 'Developers', to: '/developers/'},
            {label: 'Policies', to: '/policies/'},
          ],
        },
        {
          title: 'Connect',
          items: [
            {html: socialIconsHtml},
            {html: isoBadgeHtml},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} GHI Electronics, LLC.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['csharp'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
