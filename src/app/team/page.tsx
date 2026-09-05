import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, Button, Container, EmptyState, Section } from '@cornelprime/ui';
import { api, safe, type TeamMember } from '@/lib/api';
import { env } from '@/lib/env';
import { mediaUrl } from '@/lib/media';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Team',
  description: 'The people behind Cornelprime Technologies.',
  alternates: { canonical: '/team' },
};

const LINK_LABELS: Record<string, string> = {
  linkedin: 'LinkedIn', github: 'GitHub', x: 'X', website: 'Website',
};

export default async function TeamPage() {
  const team = await safe(() => api.team.list(), [] as TeamMember[]);
  const soloFounder = team.length === 1 && team[0]?.isFounder;

  return (
    <Section>
      <Container>
        <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">Team</h1>

        <p className="mt-4 max-w-2xl text-[length:var(--text-body-lg)] text-[var(--fg-muted)]">
          {soloFounder
            ? 'Cornelprime is currently a founder-led practice, working with a vetted network of specialists when a project needs more hands. We would rather tell you that than invent a headcount you would find out about anyway.'
            : 'Engineers who want to understand the whole system, not just their layer.'}
        </p>

        {team.length === 0 ? (
          <EmptyState
            className="mt-12"
            title="No team members published"
            description="Team members are managed in the admin dashboard and appear here once added."
          />
        ) : (
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <article key={member.id} className="flex flex-col gap-3">
                <div className="aspect-4/5 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-raised)]">
                  {member.photo ? (
                    /* Storage host is configured at runtime, so next/image
                       cannot allowlist it at build time. */
                    <img
                      src={mediaUrl(member.photo.storageKey)}
                      alt={member.photo.alt ?? member.name}
                      className="size-full object-cover"
                    />
                  ) : (
                    <div className="grid size-full place-items-center">
                      <span
                        aria-hidden="true"
                        className="font-display text-[length:var(--text-display-lg)] text-[var(--border)]"
                      >
                        {member.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <h2 className="font-display text-[length:var(--text-h3)]">{member.name}</h2>
                  <p className="text-[0.875rem] text-[var(--highlight)]">{member.role}</p>
                </div>

                <p className="text-[0.9375rem] leading-relaxed text-[var(--fg-muted)]">
                  {member.bio}
                </p>

                {member.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {member.skills.map((s) => (
                      <Badge key={s} tone="neutral" size="sm">{s}</Badge>
                    ))}
                  </div>
                )}

                {Object.keys(member.links).length > 0 && (
                  <ul className="flex flex-wrap gap-x-4 text-[0.8125rem]">
                    {Object.entries(member.links)
                      .filter(([, url]) => Boolean(url))
                      .map(([key, url]) => (
                        <li key={key}>
                          <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--accent)] hover:underline"
                          >
                            {LINK_LABELS[key] ?? key}
                          </a>
                        </li>
                      ))}
                    {member.isFounder && (
                      <li>
                        <a href={env.portfolioUrl} className="text-[var(--accent)] hover:underline">
                          Portfolio
                        </a>
                      </li>
                    )}
                  </ul>
                )}
              </article>
            ))}
          </div>
        )}

        <div className="mt-16 border-t border-[var(--border)] pt-10">
          <h2 className="font-display text-[length:var(--text-h2)] tracking-tight">
            Want to work here?
          </h2>
          <p className="mt-2 max-w-2xl text-[var(--fg-muted)]">
            We hire engineers who want to understand the whole system.
          </p>
          <Button asChild variant="secondary" className="mt-5">
            <Link href="/careers">See open roles</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
