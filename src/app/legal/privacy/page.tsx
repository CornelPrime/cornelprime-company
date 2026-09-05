import type { Metadata } from 'next';
import { Container, Prose, Section } from '@cornelprime/ui';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Cornelprime Technologies Ltd collects, uses and retains personal data.',
  alternates: { canonical: '/legal/privacy' },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <Section>
      <Container width="prose">
        <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">
          Privacy Policy
        </h1>
        <p className="mt-3 text-[0.8125rem] text-[var(--fg-muted)]">
          Last updated 5 September 2026
        </p>

        <div className="mt-6 rounded-[var(--radius-lg)] border border-[var(--color-warning)] bg-[color-mix(in_srgb,var(--color-warning)_10%,transparent)] p-5 text-[0.875rem]">
          <strong>Draft.</strong> This policy is written to be accurate about what the site
          actually does, but it has not been reviewed by a lawyer. Have it reviewed before
          taking enterprise or government work.
        </div>

        <Prose className="mt-8">
          <h2>Who we are</h2>
          <p>
            Cornelprime Technologies Ltd (RC 8904709), a private company limited by shares
            registered in Abuja, Nigeria, is the data controller for personal data collected
            through this website.
          </p>

          <h2>What we collect</h2>
          <ul>
            <li><strong>Contact submissions</strong> — your name, email address, and optionally your phone number, company, project type, budget band, timeline and message.</li>
            <li><strong>Job applications</strong> — your name, contact details, CV and anything else you choose to send.</li>
            <li><strong>Newsletter subscriptions</strong> — your email address, and your name if you give it.</li>
            <li><strong>Usage data</strong> — page path, referrer, approximate country and device type. This is collected first-party and without cookies; your IP address is stored only as a salted hash that rotates daily, and is never stored in the clear.</li>
          </ul>

          <h2>Why we collect it</h2>
          <p>
            To answer your enquiry, to assess your application, to send you the newsletter you
            asked for, and to understand which pages are useful. We do not sell personal data,
            and we do not use it for advertising.
          </p>

          <h2>How long we keep it</h2>
          <ul>
            <li>Contact submissions — 24 months</li>
            <li>Job applications — 12 months after a decision</li>
            <li>Unconfirmed newsletter subscriptions — 7 days, then deleted</li>
            <li>Usage data — 14 months</li>
          </ul>
          <p>These periods are enforced by a scheduled job, not by intention.</p>

          <h2>Your rights</h2>
          <p>
            Under the Nigeria Data Protection Act 2023 you may request access to the personal
            data we hold about you, ask us to correct it, ask us to delete it, or object to
            our processing of it. Email us and we will respond within 30 days.
          </p>

          <h2>Cookies</h2>
          <p>
            This site sets no tracking or advertising cookies. Your theme preference is stored
            in your browser&rsquo;s local storage and never leaves your device.
          </p>

          <h2>Who else sees your data</h2>
          <p>
            Our hosting and email providers process data on our behalf under contract. We do
            not share your personal data with anyone else unless the law requires it.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this policy, or a request about your data, can be sent through our
            contact page.
          </p>
        </Prose>
      </Container>
    </Section>
  );
}
