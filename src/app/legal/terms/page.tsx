import type { Metadata } from 'next';
import { Container, Prose, Section } from '@cornelprime/ui';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms governing the use of the Cornelprime Technologies website.',
  alternates: { canonical: '/legal/terms' },
};

export default function TermsPage() {
  return (
    <Section>
      <Container width="prose">
        <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">
          Terms of Use
        </h1>
        <p className="mt-3 text-[0.8125rem] text-[var(--fg-muted)]">
          Last updated 5 September 2026
        </p>

        <div className="mt-6 rounded-[var(--radius-lg)] border border-[var(--color-warning)] bg-[color-mix(in_srgb,var(--color-warning)_10%,transparent)] p-5 text-[0.875rem]">
          <strong>Draft.</strong> Not reviewed by a lawyer. Have it reviewed before relying on it.
        </div>

        <Prose className="mt-8">
          <h2>These terms</h2>
          <p>
            This website is operated by Cornelprime Technologies Ltd (RC 8904709), Abuja,
            Nigeria. By using it you accept these terms.
          </p>

          <h2>Content on this site</h2>
          <p>
            We write in good faith about how we work, but nothing here is professional advice
            for your specific situation, and nothing here forms a contract. Engagements are
            governed by a separate signed agreement.
          </p>

          <h2>Intellectual property</h2>
          <p>
            The content, design, logo and code of this site belong to Cornelprime Technologies
            Ltd. You may quote or link to it with attribution; you may not reproduce it
            wholesale or present it as your own.
          </p>

          <h2>Acceptable use</h2>
          <p>
            Do not attempt to interfere with the site, gain unauthorised access to it, submit
            automated or fraudulent enquiries, or use it to distribute unlawful material.
          </p>

          <h2>Third-party links</h2>
          <p>
            We link to external sites we find useful. We do not control them and are not
            responsible for their content.
          </p>

          <h2>Liability</h2>
          <p>
            The site is provided as it is. To the extent the law permits, we are not liable
            for loss arising from your use of it.
          </p>

          <h2>Governing law</h2>
          <p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>
        </Prose>
      </Container>
    </Section>
  );
}
