import type { Metadata } from 'next';
import { Container, EmptyState, Section } from '@cornelprime/ui';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Case studies — the problem, the constraints, the architecture and the measured outcome.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <Section>
      <Container>
        <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">Work</h1>
        <p className="mt-4 max-w-2xl text-[length:var(--text-body-lg)] text-[var(--fg-muted)]">
          Each case study states the business situation, the real constraints, the
          architecture and what it measurably changed.
        </p>
        <EmptyState
          className="mt-12"
          title="No case studies published yet"
          description="Case studies are written in the admin dashboard and appear here once published. Client names are used only with written permission; everything else is anonymised."
        />
      </Container>
    </Section>
  );
}
