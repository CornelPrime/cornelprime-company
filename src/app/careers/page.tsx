import type { Metadata } from 'next';
import Link from 'next/link';
import { Button, Container, EmptyState, Prose, Section } from '@cornelprime/ui';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Engineering roles at Cornelprime Technologies, Abuja.',
  alternates: { canonical: '/careers' },
};

export default function CareersPage() {
  return (
    <Section>
      <Container>
        <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">
          Careers
        </h1>
        <p className="mt-4 max-w-2xl text-[length:var(--text-body-lg)] text-[var(--fg-muted)]">
          We hire engineers who want to understand the whole system, not just their layer.
        </p>

        <div className="mt-12 grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <EmptyState
            title="No open roles right now"
            description="We are not hiring at the moment. If you would still like to be considered when we are, send us your CV and tell us what you have built."
            action={
              <Button asChild variant="accent">
                <Link href="/contact">Send us your CV</Link>
              </Button>
            }
          />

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
              Real ownership of systems, architecture decisions you participate in rather than
              receive, and code review that teaches rather than gatekeeps.
            </p>
          </Prose>
        </div>
      </Container>
    </Section>
  );
}
