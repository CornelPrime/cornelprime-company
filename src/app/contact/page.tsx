import type { Metadata } from 'next';
import { Container, Section } from '@cornelprime/ui';
import { api, safe, type Settings } from '@/lib/api';
import { LeadForm } from '@/components/lead-form';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Tell us what you are building. Software development, cloud and DevOps, and technical consulting from Abuja, Nigeria.',
  alternates: { canonical: '/contact' },
};

export default async function ContactPage({
  searchParams,
}: { searchParams: Promise<{ service?: string }> }) {
  const [{ service }, settings] = await Promise.all([
    searchParams,
    safe(() => api.settings.get(), {} as Settings),
  ]);

  return (
    <Section>
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">
              Tell us what you&rsquo;re building
            </h1>
            <p className="mt-4 max-w-xl text-[length:var(--text-body-lg)] text-[var(--fg-muted)]">
              The more concrete you are about the problem, the more useful our first reply
              will be. If we&rsquo;re not the right people for it, we&rsquo;ll tell you that
              too.
            </p>
            <div className="mt-10">
              <LeadForm defaultService={service} />
            </div>
          </div>

          <aside className="space-y-8 lg:pt-24">
            <div>
              <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                Office
              </h2>
              {settings.credentials?.address ? (
                <address className="mt-2 not-italic text-[0.9375rem] leading-relaxed text-[var(--fg-muted)]">
                  {settings.credentials.address}
                </address>
              ) : (
                <p className="mt-2 text-[0.9375rem] text-[var(--fg-muted)]">Abuja, Nigeria</p>
              )}
            </div>

            <div>
              <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                Response time
              </h2>
              <p className="mt-2 text-[0.9375rem] text-[var(--fg-muted)]">
                {settings.responseTime ?? 'We reply within one business day.'}
              </p>
            </div>

            {settings.credentials && (
              <div>
                <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                  Registered
                </h2>
                <p className="mt-2 font-mono text-[0.8125rem] leading-relaxed text-[var(--fg-muted)]">
                  Cornelprime Technologies Ltd<br />
                  RC {settings.credentials.rcNumber}<br />
                  {settings.credentials.scuml && <>SCUML registered<br /></>}
                  Incorporated {new Date(settings.credentials.incorporated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </div>
            )}
          </aside>
        </div>
      </Container>
    </Section>
  );
}
