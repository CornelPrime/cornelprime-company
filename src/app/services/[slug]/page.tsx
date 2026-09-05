import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Badge, Button, Container, Prose, Section } from '@cornelprime/ui';
import { api, ApiError, safe, type ServiceSummary } from '@/lib/api';
import { absolute } from '@/lib/env';

export const revalidate = 300;

async function load(slug: string) {
  try {
    return await api.services.bySlug(slug);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}

export async function generateStaticParams() {
  const services = await safe(() => api.services.list(), [] as ServiceSummary[]);
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = await load(slug);
  if (!service) return { title: 'Not found', robots: { index: false, follow: false } };
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: absolute(`/services/${service.slug}`) },
    openGraph: { title: service.title, description: service.summary, type: 'website' },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await load(slug);
  if (!service) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.summary,
    provider: { '@type': 'Organization', name: 'Cornelprime Technologies Ltd' },
    areaServed: 'NG',
    ...(service.faq.length
      ? {
          mainEntityOfPage: {
            '@type': 'FAQPage',
            mainEntity: service.faq.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
        }
      : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Section spacing="sm">
        <Container>
          <Link href="/services" className="text-[0.8125rem] text-[var(--fg-muted)] hover:text-[var(--fg)]">
            ← Services
          </Link>
          <h1 className="mt-6 max-w-3xl font-display text-[length:var(--text-display-lg)] leading-tight tracking-tight">
            {service.title}
          </h1>
          <p className="mt-3 text-[length:var(--text-body-lg)] font-medium text-[var(--highlight)]">
            {service.tagline}
          </p>
          <p className="mt-5 max-w-2xl text-[length:var(--text-body-lg)] leading-relaxed text-[var(--fg-muted)]">
            {service.summary}
          </p>
        </Container>
      </Section>

      <Section spacing="sm" className="border-t border-[var(--border)]">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              {service.descriptionHtml && <Prose html={service.descriptionHtml} />}

              {service.deliverables.length > 0 && (
                <>
                  <h2 className="mt-10 font-display text-[length:var(--text-h2)]">What you get</h2>
                  <ul className="mt-5 space-y-3">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex gap-3 text-[0.9375rem] leading-relaxed">
                        <span aria-hidden="true" className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-[var(--highlight)]" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {service.faq.length > 0 && (
                <>
                  <h2 className="mt-12 font-display text-[length:var(--text-h2)]">
                    Common questions
                  </h2>
                  <dl className="mt-5 divide-y divide-[var(--border)]">
                    {service.faq.map((f) => (
                      <div key={f.q} className="py-4">
                        <dt className="font-medium">{f.q}</dt>
                        <dd className="mt-1.5 text-[0.9375rem] text-[var(--fg-muted)]">{f.a}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              )}
            </div>

            <aside className="space-y-8">
              {service.techStack.length > 0 && (
                <div>
                  <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                    Typical stack
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.techStack.map((t) => (
                      <Badge key={t} tone="neutral">{t}</Badge>
                    ))}
                  </div>
                </div>
              )}

              {service.caseStudies.length > 0 && (
                <div>
                  <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                    Related work
                  </h2>
                  <ul className="mt-3 space-y-3">
                    {service.caseStudies.map((c) => (
                      <li key={c.slug}>
                        <Link href={`/work/${c.slug}`} className="text-[0.9rem] text-[var(--accent)] hover:underline">
                          {c.clientAnonymised ? c.domain : c.client}: {c.outcomeHeadline}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-raised)] p-6">
                <h2 className="font-display text-[length:var(--text-h3)]">
                  Is this what you need?
                </h2>
                <p className="mt-2 text-[0.9rem] text-[var(--fg-muted)]">
                  Tell us the problem. If we&rsquo;re not the right people, we&rsquo;ll say so.
                </p>
                <Button asChild variant="accent" className="mt-4 w-full">
                  <Link href={`/contact?service=${service.slug}`}>Start a conversation</Link>
                </Button>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
