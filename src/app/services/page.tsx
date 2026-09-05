import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardBody, CardTitle, Container, EmptyState, Section } from '@cornelprime/ui';
import { api, safe, type ServiceSummary } from '@/lib/api';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Product engineering, backend and API systems, cloud and DevOps, AI and data, technical consulting, and training for engineering teams.',
  alternates: { canonical: '/services' },
};

export default async function ServicesPage() {
  const services = await safe(() => api.services.list(), [] as ServiceSummary[]);

  return (
    <Section>
      <Container>
        <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">
          Services
        </h1>
        <p className="mt-4 max-w-2xl text-[length:var(--text-body-lg)] text-[var(--fg-muted)]">
          We take on work where the hard part is the system, not the screen.
        </p>

        {services.length === 0 ? (
          <EmptyState
            className="mt-12"
            title="No services published"
            description="Service lines are managed in the admin dashboard and appear here once published."
          />
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((s) => (
              <Link key={s.id} href={`/services/${s.slug}`} className="group">
                <Card className="h-full transition-colors group-hover:border-[var(--accent)]">
                  <CardBody className="flex h-full flex-col gap-3">
                    <CardTitle className="group-hover:text-[var(--accent)]">{s.title}</CardTitle>
                    <p className="text-[0.8125rem] font-medium text-[var(--highlight)]">{s.tagline}</p>
                    <p className="flex-1 text-[0.9375rem] leading-relaxed text-[var(--fg-muted)]">
                      {s.summary}
                    </p>
                    {s.techStack.length > 0 && (
                      <p className="mt-2 font-mono text-[0.7rem] text-[var(--fg-muted)]">
                        {s.techStack.slice(0, 5).join(' · ')}
                      </p>
                    )}
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
