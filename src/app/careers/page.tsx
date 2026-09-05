import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, Button, Card, Container, EmptyState, Prose, Section } from '@cornelprime/ui';
import { api, safe, type JobSummary } from '@/lib/api';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Engineering roles at Cornelprime Technologies, Abuja.',
  alternates: { canonical: '/careers' },
};

const MODE: Record<string, string> = { ONSITE: 'On-site', HYBRID: 'Hybrid', REMOTE: 'Remote' };
const TYPE: Record<string, string> = {
  FULL_TIME: 'Full time', PART_TIME: 'Part time',
  CONTRACT: 'Contract', INTERNSHIP: 'Internship',
};

export default async function CareersPage() {
  const jobs = await safe(() => api.jobs.list(), [] as JobSummary[]);

  return (
    <Section>
      <Container>
        <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">Careers</h1>
        <p className="mt-4 max-w-2xl text-[length:var(--text-body-lg)] text-[var(--fg-muted)]">
          We hire engineers who want to understand the whole system, not just their layer.
        </p>

        <div className="mt-12 grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            {jobs.length === 0 ? (
              <EmptyState
                title="No open roles right now"
                description="We are not hiring at the moment. If you would like to be considered when we are, tell us what you have built."
                action={
                  <Button asChild variant="accent">
                    <Link href="/contact">Send us your CV</Link>
                  </Button>
                }
              />
            ) : (
              <ul className="flex flex-col gap-4">
                {jobs.map((job) => (
                  <li key={job.id}>
                    <Link href={`/careers/${job.slug}`} className="group block">
                      <Card className="p-6 transition-colors group-hover:border-[var(--accent)]">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.75rem] text-[var(--fg-muted)]">
                          <span className="font-medium text-[var(--highlight)]">{job.department}</span>
                          <span aria-hidden="true">·</span>
                          <span>{TYPE[job.employmentType] ?? job.employmentType}</span>
                          <span aria-hidden="true">·</span>
                          <span>{MODE[job.workMode] ?? job.workMode}</span>
                          <span aria-hidden="true">·</span>
                          <span>{job.location}</span>
                        </div>
                        <h2 className="mt-2 font-display text-[length:var(--text-h2)] tracking-tight group-hover:text-[var(--accent)]">
                          {job.title}
                        </h2>
                        <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--fg-muted)]">
                          {job.summary}
                        </p>
                        {job.techStack.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {job.techStack.map((t) => (
                              <Badge key={t} tone="neutral" size="sm">{t}</Badge>
                            ))}
                          </div>
                        )}
                      </Card>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Prose className="text-[0.9375rem]">
            <h2>How we hire</h2>
            <p>
              A conversation about your experience, a technical discussion about a system you
              have actually built, and a paid take-home if the role needs one. No whiteboard
              algorithm puzzles — we have never once needed to invert a binary tree under time
              pressure in production.
            </p>
            <h2>What we offer</h2>
            <p>
              Real ownership of systems, architecture decisions you take part in rather than
              receive, and code review that teaches rather than gatekeeps.
            </p>
            <h2>What we ask</h2>
            <p>
              That you can explain your choices, including the ones that turned out badly. We
              write our decisions down here, and we expect the same of each other.
            </p>
          </Prose>
        </div>
      </Container>
    </Section>
  );
}
