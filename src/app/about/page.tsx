import type { Metadata } from 'next';
import Link from 'next/link';
import { Button, Container, Prose, Section } from '@cornelprime/ui';
import { api, safe, type Settings } from '@/lib/api';
import { env, siteUrl } from '@/lib/env';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'About',
  description:
    'Cornelprime Technologies Ltd — a Nigerian software engineering company registered in Abuja, building backend systems, cloud infrastructure and the engineering practice around them.',
  alternates: { canonical: '/about' },
};

/** From the CAC memorandum objects, in buyer language. */
const OBJECTS = [
  'Software development — design, build, deployment and maintenance of mobile and web applications, enterprise systems and digital platforms',
  'Information technology consulting — cloud computing, DevOps, systems integration, networking, cybersecurity and digital transformation',
  'Artificial intelligence, data and emerging technologies — machine learning, natural language processing, data analytics and related solutions',
  'Technology training, research and capacity building — software engineering training, digital literacy and applied research',
];

export default async function AboutPage() {
  const settings = await safe(() => api.settings.get(), {} as Settings);
  const c = settings.credentials;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Cornelprime Technologies Ltd',
    url: siteUrl,
    foundingDate: c?.incorporated ?? '2025-10-08',
    ...(c?.rcNumber ? { identifier: `RC ${c.rcNumber}` } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: c?.address ?? 'Abuja',
      addressLocality: 'Abuja',
      addressRegion: 'FCT',
      addressCountry: 'NG',
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Section>
        <Container>
          <h1 className="max-w-3xl font-display text-[length:var(--text-display-lg)] tracking-tight">
            A software company that writes its decisions down
          </h1>

          <div className="mt-12 grid gap-14 lg:grid-cols-[1.4fr_1fr]">
            <Prose>
              <p>
                Cornelprime Technologies Ltd was incorporated in Abuja in October 2025. It
                exists because too much software in this market is delivered without anyone
                being able to explain why it was built that way — and that bill always
                arrives later, usually at the worst possible moment.
              </p>
              <h2>What we do</h2>
              <p>
                We build and operate backend systems, cloud infrastructure and the
                engineering practice around them. Sometimes that means writing the software.
                Sometimes it means reviewing an architecture, fixing a deployment pipeline, or
                training the team that will own it after we leave.
              </p>
              <h2>How we work</h2>
              <p>
                Every engagement produces artefacts you keep whether or not you keep working
                with us: a scoping document, architecture decision records with the trade-offs
                named, and a runbook your team can operate from. If we think you don&rsquo;t
                need what you asked for, we say so before invoicing for it.
              </p>
              <h2>Registered scope</h2>
              <p>Our incorporation covers four areas of activity:</p>
              <ul>
                {OBJECTS.map((o) => <li key={o}>{o}</li>)}
              </ul>
            </Prose>

            <aside>
              <div className="sticky top-28 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-raised)] p-6">
                <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                  Company details
                </h2>
                <dl className="mt-4 space-y-3.5 text-[0.875rem]">
                  <div>
                    <dt className="text-[var(--fg-muted)]">Registered name</dt>
                    <dd className="font-medium">Cornelprime Technologies Ltd</dd>
                  </div>
                  {c?.rcNumber && (
                    <div>
                      <dt className="text-[var(--fg-muted)]">RC number</dt>
                      <dd className="font-mono font-medium">{c.rcNumber}</dd>
                    </div>
                  )}
                  {c?.incorporated && (
                    <div>
                      <dt className="text-[var(--fg-muted)]">Incorporated</dt>
                      <dd className="font-medium">
                        {new Date(c.incorporated).toLocaleDateString('en-GB', {
                          day: 'numeric', month: 'long', year: 'numeric',
                        })}
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-[var(--fg-muted)]">Type</dt>
                    <dd className="font-medium">Private company limited by shares</dd>
                  </div>
                  {c?.scuml && (
                    <div>
                      <dt className="text-[var(--fg-muted)]">Compliance</dt>
                      <dd className="font-medium">SCUML registered</dd>
                    </div>
                  )}
                  {c?.address && (
                    <div>
                      <dt className="text-[var(--fg-muted)]">Registered office</dt>
                      <dd className="font-medium not-italic leading-relaxed">{c.address}</dd>
                    </div>
                  )}
                </dl>
                <p className="mt-5 text-[0.75rem] leading-relaxed text-[var(--fg-muted)]">
                  These are matters of public record with the Corporate Affairs Commission.
                  We publish them so procurement does not have to ask.
                </p>
              </div>
            </aside>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-10">
            <Button asChild variant="accent"><Link href="/contact">Start a project</Link></Button>
            <Button asChild variant="secondary"><Link href="/careers">Work with us</Link></Button>
            <a href={env.NEXT_PUBLIC_PORTFOLIO_URL} className="text-[0.9rem] text-[var(--accent)] hover:underline">
              Meet the founder →
            </a>
          </div>
        </Container>
      </Section>
    </>
  );
}
