import Link from 'next/link';
import {
  Button, Card, CardBody, CardDescription, CardTitle, Container, Section,
  TestimonialCard,
} from '@cornelprime/ui';
import {
  api, safe,
  type PostSummary, type ServiceSummary, type Settings, type Testimonial,
} from '@/lib/api';
import { siteUrl } from '@/lib/env';

export const revalidate = 300;

const PROCESS = [
  { step: '01', title: 'Discover', detail: 'We map the problem, the constraints and the money. You get a scoping document, not a slide deck.' },
  { step: '02', title: 'Architect', detail: 'System design with the trade-offs written down. Architecture decision records you can hold us to.' },
  { step: '03', title: 'Build', detail: 'Fortnightly demos against working software. No status meeting substitutes for a running system.' },
  { step: '04', title: 'Operate', detail: 'Deployment pipeline, monitoring and a runbook, so your team can run it without us.' },
];

export default async function HomePage() {
  const [services, settings, { data: posts }, testimonials] = await Promise.all([
    safe(() => api.services.list(), [] as ServiceSummary[]),
    safe(() => api.settings.get(), {} as Settings),
    safe(() => api.posts.list({ limit: 3 }), { data: [] as PostSummary[] }),
    safe(() => api.testimonials.list({ featured: true }), [] as Testimonial[]),
  ]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Cornelprime Technologies Ltd',
    url: siteUrl,
    slogan: settings.motto ?? 'Built from first principles.',
    foundingDate: settings.credentials?.incorporated ?? '2025-10-08',
    ...(settings.credentials?.rcNumber
      ? { identifier: `RC ${settings.credentials.rcNumber}` }
      : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Abuja',
      addressRegion: 'FCT',
      addressCountry: 'NG',
    },
    areaServed: 'NG',
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Section spacing="lg">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <h1 className="font-display text-[length:var(--text-display-xl)] leading-[1.02] tracking-tight">
                {settings.motto ?? 'Built from first principles.'}
              </h1>
              <p className="mt-6 max-w-xl text-[length:var(--text-body-lg)] leading-relaxed text-[var(--fg-muted)]">
                Cornelprime Technologies builds and operates software for teams that
                can&rsquo;t afford to guess — backend systems, cloud infrastructure and the
                engineering practice around them.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" variant="accent">
                  <Link href="/contact">Start a project</Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <Link href="/work">See our work</Link>
                </Button>
              </div>
            </div>

            <ArchitectureDiagram />
          </div>
        </Container>
      </Section>

      {settings.credentials && (
        <div className="border-y border-[var(--border)] bg-[var(--bg-raised)] py-4">
          <Container>
            <p className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[0.75rem] text-[var(--fg-muted)]">
              <span>RC {settings.credentials.rcNumber}</span>
              {settings.credentials.scuml && <span>SCUML registered</span>}
              <span>Incorporated {new Date(settings.credentials.incorporated).getFullYear()}</span>
              <span>Abuja, Nigeria</span>
            </p>
          </Container>
        </div>
      )}

      <Section>
        <Container>
          <h2 className="font-display text-[length:var(--text-display-lg)] tracking-tight">
            What we do
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link key={s.id} href={`/services/${s.slug}`} className="group">
                <Card className="h-full transition-colors group-hover:border-[var(--accent)]">
                  <CardBody className="flex h-full flex-col gap-3">
                    <CardTitle className="group-hover:text-[var(--accent)]">{s.title}</CardTitle>
                    <p className="text-[0.8125rem] font-medium text-[var(--highlight)]">
                      {s.tagline}
                    </p>
                    <CardDescription className="flex-1">{s.summary}</CardDescription>
                    <span className="mt-2 text-[0.85rem] text-[var(--accent)]">Learn more →</span>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-t border-[var(--border)]">
        <Container>
          <h2 className="font-display text-[length:var(--text-display-lg)] tracking-tight">
            How we work
          </h2>
          <p className="mt-3 max-w-2xl text-[var(--fg-muted)]">
            Every stage produces an artefact you keep, whether or not you keep working with us.
          </p>
          <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p) => (
              <li key={p.step} className="border-t-2 border-[var(--highlight)] pt-4">
                <span className="font-mono text-[0.75rem] text-[var(--fg-muted)]">{p.step}</span>
                <h3 className="mt-1 font-display text-[length:var(--text-h3)]">{p.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--fg-muted)]">
                  {p.detail}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* The whole block disappears when there are no published quotes. A
          placeholder testimonial is worse than no testimonial. */}
      {testimonials.length > 0 && (
        <Section className="border-t border-[var(--border)]">
          <Container>
            <h2 className="font-display text-[length:var(--text-display-lg)] tracking-tight">
              What clients say
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {testimonials.slice(0, 2).map((t) => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {posts.length > 0 && (
        <Section className="border-t border-[var(--border)]">
          <Container>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-[length:var(--text-display-lg)] tracking-tight">
                Insights
              </h2>
              <Link href="/insights" className="text-[0.9rem] text-[var(--accent)] hover:underline">
                All insights →
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {posts.map((p) => (
                <article key={p.id}>
                  <Link href={`/insights/${p.slug}`} className="group">
                    <h3 className="font-display text-[length:var(--text-h3)] leading-snug group-hover:text-[var(--accent)]">
                      {p.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-[0.9rem] text-[var(--fg-muted)]">{p.excerpt}</p>
                  <p className="mt-2 text-[0.75rem] text-[var(--fg-muted)]">
                    {p.readingMinutes} min read
                  </p>
                </article>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <section className="bg-[var(--highlight)] py-16">
        <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="text-[var(--color-ink)]">
            <h2 className="font-display text-[length:var(--text-h1)] tracking-tight">
              Tell us what you&rsquo;re building.
            </h2>
            <p className="mt-2 max-w-xl opacity-80">
              {settings.responseTime ?? 'We reply within one business day.'}
            </p>
          </div>
          <Button asChild size="lg" className="bg-[var(--color-ink)] text-white hover:brightness-125">
            <Link href="/contact">Start a conversation</Link>
          </Button>
        </Container>
      </section>
    </>
  );
}

/**
 * The hero graphic. A real request path, drawn in the brand palette — not a
 * stock illustration. Static SVG: nothing animates, so nothing to disable for
 * reduced motion.
 */
function ArchitectureDiagram() {
  return (
    <svg viewBox="0 0 420 300" className="w-full" role="img" aria-label="A typical system we build: clients reaching an API gateway, which fans out to services backed by a database and cache">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--fg-muted)" />
        </marker>
      </defs>
      <g fontFamily="var(--font-mono)" fontSize="10" fill="var(--fg-muted)">
        <g stroke="var(--fg-muted)" strokeWidth="1" markerEnd="url(#arrow)" opacity="0.5">
          <line x1="96" y1="45" x2="168" y2="45" /><line x1="96" y1="90" x2="168" y2="90" />
          <line x1="210" y1="118" x2="210" y2="152" />
          <line x1="180" y1="200" x2="128" y2="234" /><line x1="240" y1="200" x2="292" y2="234" />
        </g>
        <g>
          <rect x="16" y="28" width="80" height="34" rx="8" fill="var(--bg-raised)" stroke="var(--border)" />
          <text x="56" y="49" textAnchor="middle">Web</text>
          <rect x="16" y="73" width="80" height="34" rx="8" fill="var(--bg-raised)" stroke="var(--border)" />
          <text x="56" y="94" textAnchor="middle">Mobile</text>
          <rect x="168" y="50" width="84" height="34" rx="8" fill="var(--color-prime)" stroke="var(--color-prime)" />
          <text x="210" y="71" textAnchor="middle" fill="#fff">Gateway</text>
          <rect x="160" y="152" width="100" height="48" rx="10" fill="var(--bg-raised)" stroke="var(--color-ember)" strokeWidth="1.5" />
          <text x="210" y="172" textAnchor="middle" fill="var(--fg)">Services</text>
          <text x="210" y="188" textAnchor="middle" fontSize="9">NestJS</text>
          <rect x="72" y="234" width="96" height="40" rx="10" fill="var(--bg-raised)" stroke="var(--border)" />
          <text x="120" y="259" textAnchor="middle">PostgreSQL</text>
          <rect x="252" y="234" width="96" height="40" rx="10" fill="var(--bg-raised)" stroke="var(--border)" />
          <text x="300" y="259" textAnchor="middle">Redis</text>
        </g>
      </g>
    </svg>
  );
}
