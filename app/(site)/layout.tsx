import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './site.css';
import Header from '@/components/Header';
import Reveal from '@/components/Reveal';
import Track from '@/components/Track';
import { getPosts, getSite } from '@/lib/data';
import { KEYWORDS, pickDesc, pickTitle, SITE_URL } from '@/lib/seo';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { s } = await getSite();
  const title = pickTitle(s.site_title);
  const description = pickDesc(s.site_description);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${s.name}` },
    description,
    keywords: KEYWORDS,
    authors: [{ name: s.name, url: SITE_URL }],
    creator: s.name,
    alternates: { canonical: '/' },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    openGraph: { title, description, type: 'website', url: SITE_URL, siteName: s.name, locale: 'en_KE', images: [{ url: '/levy.png', width: 1000, height: 862, alt: s.name }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/levy.png'] },
    other: { 'geo.region': 'KE', 'geo.placename': 'Kenya' },
  };
}

const THEME_SCRIPT = `document.documentElement.classList.add('js');try{var t=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}`;

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [{ s }, posts] = await Promise.all([getSite(), getPosts()]);
  return (
    <html lang="en-KE" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Caveat:wght@500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Header shortName={s.short_name} initials={s.initials} whatsapp={s.whatsapp} hasBlog={posts.length > 0} />
        {children}
        <Track />
        <Reveal />
      </body>
    </html>
  );
}
