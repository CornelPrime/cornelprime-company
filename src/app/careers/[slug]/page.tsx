import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Badge, Container, Section } from '@cornelprime/ui';
import { api, ApiError, safe, type JobSummary } from '@/lib/api';
import { absolute, siteUrl } from '@/lib/env';
import { ApplicationForm } from '@/components/application-form';

export const revalidate = 60;

const MODE: Record<string, string> = { ONSITE: 'On-site', HYBRID: 'Hybrid', REMOTE: 'Remote' };
const TYPE: Record<string, string> = {
  FULL_TIME: 'Full time', PART_TIME: 'Part time',
  CONTRACT: 'Contract', INTERNSHIP: 'Internship',
};

async function load(slug: string) {
  try {
    return await api.jobs.bySlug(slug);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}

export async function generateStaticParams() {
  const jobs = await safe(() => api.jobs.list(), [] as JobSummary[]);
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({
  params,
}: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const job = await load(slug);
  if (!job) return { title: 'Role closed', robots: { index: false, follow: false } };
  return {
    title: job.title,
    description: job.summary,
    alternates: { canonical: absolute(`/careers/${job.slug}`) },
    openGraph: { title: job.title, description: job.summary, type: 'website' },
  };
}

function salary(job: { salaryMin: number | null; salaryMax: number | null; salaryCurrency: string; salaryPeriod: string }) {
  if (!job.salaryMin && !job.salaryMax) return null;
  const fmt = (n: number) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency', currency: job.salaryCurrency,
      maximumFractionDigits: 0, notation: 'compact',
    }).format(n);
  const range = job.salaryMin && job.salaryMax
    ? `${fmt(job.salaryMin)} – ${fmt(job.salaryMax)}`
    : fmt(job.salaryMin ?? job.salaryMax!);
  return `${range} per ${job.salaryPeriod}`;
}

export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = await load(slug);
  if (!job) notFound();

  const pay = salary(job);

  // JobPosting is what surfaces a role in Google Jobs.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: [job.summary, ...job.responsibilities, ...job.requirements].join(' '),
    datePosted: job.publishedAt,
    validThrough: job.closesAt ?? undefined,
    employmentType: job.employmentType,
    hiringOrganization: {
      '@type': 'Organization', name: 'Cornelprime Technologies Ltd', sameAs: siteUrl,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress', addressLocality: 'Abuja', addressRegion: 'FCT', addressCountry: 'NG',
      },
    },
    ...(job.workMode === 'REMOTE' ? { jobLocationType: 'TELECOMMUTE' } : {}),
    ...(job.salaryMin
      ? {
          baseSalary: {
            '@type': 'MonetaryAmount',
            currency: job.salaryCurrency,
            value: {
              '@type': 'QuantitativeValue',
              minValue: job.salaryMin,
              maxValue: job.salaryMax ?? job.salaryMin,
              unitText: job.salaryPeriod.toUpperCase(),
            },
          },
        }
      : {}),
  };

  const lists = [
    { title: 'What you will do', items: job.responsibilities },
    { title: 'What we are looking for', items: job.requirements },
    { title: 'Nice to have', items: job.niceToHave },
  ].filter((l) => l.items.length > 0);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Section spacing="sm">
        <Container width="prose">
          <Link href="/careers" className="text-[0.8125rem] text-[var(--fg-muted)] hover:text-[var(--fg)]">
            ← Careers
          </Link>

          <h1 className="mt-6 font-display text-[length:var(--text-display-lg)] leading-tight tracking-tight">
            {job.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge tone="accent">{job.department}</Badge>
            <Badge tone="neutral">{TYPE[job.employmentType] ?? job.employmentType}</Badge>
            <Badge tone="neutral">{MODE[job.workMode] ?? job.workMode}</Badge>
            <Badge tone="neutral">{job.location}</Badge>
            {pay && <Badge tone="success">{pay}</Badge>}
          </div>

          {job.closesAt && (
            <p className="mt-4 text-[0.8125rem] text-[var(--fg-muted)]">
              Applications close{' '}
              {new Date(job.closesAt).toLocaleDateString('en-GB', {
                day: 'numeric', month: 'long', year: 'numeric',
              })}
              .
            </p>
          )}

          <p className="mt-6 text-[length:var(--text-body-lg)] leading-relaxed">{job.summary}</p>

          {lists.map((list) => (
            <section key={list.title} className="mt-10">
              <h2 className="font-display text-[length:var(--text-h2)] tracking-tight">
                {list.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {list.items.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed">
                    <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-[var(--highlight)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {job.techStack.length > 0 && (
            <section className="mt-10">
              <h2 className="font-display text-[length:var(--text-h2)] tracking-tight">Stack</h2>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {job.techStack.map((t) => <Badge key={t} tone="neutral">{t}</Badge>)}
              </div>
            </section>
          )}
        </Container>
      </Section>

      <Section spacing="sm" className="border-t border-[var(--border)]">
        <Container width="prose">
          <h2 className="font-display text-[length:var(--text-h2)] tracking-tight">
            Apply for this role
          </h2>
          <p className="mt-2 text-[var(--fg-muted)]">
            Your CV is stored privately and read only by us.
          </p>
          <div className="mt-8">
            <ApplicationForm slug={job.slug} title={job.title} />
          </div>
        </Container>
      </Section>
    </>
  );
}
