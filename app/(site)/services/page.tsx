import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import TA from '@/components/TA';
import { getProjects, getSite } from '@/lib/data';
import { abs, crumbs, ldJson } from '@/lib/seo';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Website, Mobile App & Software Developer in Kenya',
  description:
    'Hire Levy Makomere, a software developer in Kenya. Website development, Android and iOS app development, SaaS platforms and custom business software for clients in Nairobi and across Kenya.',
  alternates: { canonical: '/services' },
};

const SERVICES = [
  ['Website developer in Kenya', 'Business websites, landing pages, web apps and e-commerce built with modern tools such as Next.js and React. Fast on mobile data, easy to find on Google, and simple for you to update.'],
  ['Mobile app developer in Kenya', 'Android and iOS apps with a clean interface, secure sign-in, push notifications and a dependable backend. From first prototype to store release.'],
  ['Software developer for business systems', 'Custom dashboards, internal tools, booking and lead-management systems and SaaS products that replace spreadsheets and manual work.'],
] as const;

const FAQ = [
  ['Where are you based and who do you work with?', 'I am a software developer based in Kenya. I work with startups, small businesses and organizations in Nairobi and across Kenya, and with remote clients.'],
  ['What kinds of projects do you build?', 'Websites, web apps, mobile apps, SaaS platforms and custom business software. You can see examples on the home page under Projects.'],
  ['How do we start?', 'Send me a message on WhatsApp or email with what you want to build. I will reply with questions, a plan and a quote based on the scope.'],
  ['Which technologies do you use?', 'Mainly React, Next.js, Node.js, TypeScript and Firebase, chosen to fit what your project needs.'],
] as const;

export default async function Services() {
  const [{ s }, projects] = await Promise.all([getSite(), getProjects()]);
  const ld = [
    crumbs([['Home', '/'], ['Services', '/services']]),
    {
      '@context': 'https://schema.org', '@type': 'Service', name: 'Software, website and mobile app development in Kenya', url: abs('/services'),
      provider: { '@type': 'Person', name: s.name, url: abs('/') }, areaServed: { '@type': 'Country', name: 'Kenya' },
      serviceType: ['Website development', 'Mobile app development', 'Software development'],
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ];
  return (
    <main className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <div className="page" style={{ maxWidth: 'none' }}>
        <Link className="back" href="/"><Icon name="back" size={18} />Home</Link>
        <div className="pagehead">
          <small>Services</small>
          <h1>Website, App &amp; Software Developer in Kenya</h1>
          <p className="sub">I&apos;m {s.name}. I design and build websites, mobile apps and business software for clients in Nairobi and across Kenya.</p>
        </div>
        <div className="svcs">
          {SERVICES.map(([t, d]) => <div className="svc" key={t}><h2 style={{ fontSize: 18, fontWeight: 600, color: 'var(--btxt)' }}>{t}</h2><p>{d}</p></div>)}
        </div>

        <h2 className="h2" style={{ marginTop: 48 }}>Recent work,</h2>
        <div className="h2s">Projects</div>
        <div className="chips">
          {projects.map((p) => <Link className="chip" key={p.id} href={`/projects/${p.slug}`}>{p.title}</Link>)}
        </div>

        <h2 className="h2" style={{ marginTop: 48 }}>Questions,</h2>
        <div className="h2s">FAQ</div>
        <div className="faq">
          {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>

        <div style={{ marginTop: 40, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {s.whatsapp && <TA className="resume" href={`https://wa.me/${s.whatsapp}`} event="whatsapp" label="services"><span>WhatsApp me</span><em><Icon name="whatsapp" size={22} /></em></TA>}
          {s.email && <TA className="btn" href={`mailto:${s.email}`} event="email" label="services" external={false}>Email me<Icon name="arrow" size={18} /></TA>}
        </div>
      </div>
      <footer className="foot"><span>© {new Date().getFullYear()} {s.name}</span><Link href="/">Home</Link></footer>
    </main>
  );
}
