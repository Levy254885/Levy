export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://levy.co.ke').replace(/\/$/, '');
export const abs = (path: string) => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

export const SEO_TITLE = 'Levy Makomere | Software, Web & App Developer in Kenya';
export const SEO_DESC =
  'Levy Makomere is a software developer in Kenya building websites, mobile apps, SaaS platforms and business software for startups and organizations in Nairobi and across Kenya.';
export const KEYWORDS = [
  'Levy Makomere', 'software developer in Kenya', 'web developer Kenya', 'website developer in Kenya', 'app developer Kenya',
  'mobile app developer Kenya', 'full-stack developer Nairobi', 'SaaS developer Kenya', 'business software Kenya',
];

// Older saved defaults are upgraded automatically; anything you edit in Admin > Settings is respected.
const OLD_TITLES = ['Levy Makomere | Software Developer', ''];
export const pickTitle = (t?: string) => (!t || OLD_TITLES.includes(t) ? SEO_TITLE : t);
export const pickDesc = (d?: string) => (!d || d.startsWith('Levy Makomere is a software developer building') ? SEO_DESC : d);

export function personLd(s: Record<string, string>) {
  const sameAs = [s.github, s.linkedin].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: s.name, inLanguage: 'en-KE',
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'Person', '@id': `${SITE_URL}/#person`, name: s.name, alternateName: 'Levy', url: SITE_URL,
        jobTitle: s.title || 'Software Developer', image: abs('/levy.png'),
        description: SEO_DESC, ...(sameAs.length ? { sameAs } : {}), ...(s.email ? { email: s.email } : {}),
        address: { '@type': 'PostalAddress', addressCountry: 'KE' },
        knowsAbout: ['Web development', 'Mobile app development', 'Full-stack development', 'SaaS', 'Business software', 'Next.js', 'Firebase'],
      },
      {
        '@type': 'ProfessionalService', '@id': `${SITE_URL}/#service`, name: `${s.name} - Software Development`, url: SITE_URL,
        image: abs('/levy.png'), founder: { '@id': `${SITE_URL}/#person` },
        areaServed: { '@type': 'Country', name: 'Kenya' }, address: { '@type': 'PostalAddress', addressCountry: 'KE' },
        serviceType: ['Website development', 'Mobile app development', 'Software development', 'SaaS development', 'Business software development'],
        ...(s.email ? { email: s.email } : {}), ...(s.whatsapp ? { telephone: `+${s.whatsapp.replace(/\D/g, '')}` } : {}),
      },
    ],
  };
}

export const crumbs = (items: [string, string][]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

/** Safe to inline in a <script>: escapes "<" so a title can't close the tag. */
export const ldJson = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c');
