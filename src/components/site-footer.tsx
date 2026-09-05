import Link from 'next/link';
import { Lockup } from '@cornelprime/ui';
import { api, safe, type Settings } from '@/lib/api';
import { env } from '@/lib/env';

const COLUMNS = [
  {
    heading: 'Services',
    links: [
      { href: '/services/product-engineering', label: 'Product Engineering' },
      { href: '/services/backend-and-api-systems', label: 'Backend & API Systems' },
      { href: '/services/cloud-and-devops', label: 'Cloud & DevOps' },
      { href: '/services/ai-and-data', label: 'AI & Data' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/team', label: 'Team' },
      { href: '/work', label: 'Work' },
      { href: '/careers', label: 'Careers' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { href: '/insights', label: 'Insights' },
      { href: '/rss.xml', label: 'RSS' },
      { href: '/legal/privacy', label: 'Privacy' },
      { href: '/legal/terms', label: 'Terms' },
    ],
  },
];

export async function SiteFooter() {
  const settings = await safe(() => api.settings.get(), {} as Settings);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-raised)] py-14">
      <div className="mx-auto grid w-full max-w-[var(--container-content)] gap-10 px-5 sm:px-8 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="flex flex-col gap-4">
          <Lockup />
          <p className="max-w-xs text-[0.9rem] text-[var(--fg-muted)]">
            {settings.motto ?? 'Built from first principles.'}
          </p>
          <a
            href={env.portfolioUrl}
            className="text-[0.85rem] text-[var(--accent)] hover:underline"
          >
            Founder&rsquo;s portfolio →
          </a>
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.heading} aria-label={col.heading} className="flex flex-col gap-2.5">
            <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              {col.heading}
            </span>
            {col.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[0.9rem] text-[var(--fg-muted)] hover:text-[var(--fg)]"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>

      <div className="mx-auto mt-12 flex w-full max-w-[var(--container-content)] flex-col gap-2 border-t border-[var(--border)] px-5 pt-6 text-[0.8125rem] text-[var(--fg-muted)] sm:px-8 md:flex-row md:items-center md:justify-between">
        <p>© {year} Cornelprime Technologies Ltd. All rights reserved.</p>
        {settings.credentials && (
          <p className="font-mono text-[0.75rem]">
            RC {settings.credentials.rcNumber}
            {settings.credentials.scuml && ' · SCUML registered'} · Abuja, Nigeria
          </p>
        )}
      </div>
    </footer>
  );
}
