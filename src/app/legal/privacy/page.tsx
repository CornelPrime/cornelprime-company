import type { Metadata } from 'next';
import { company } from '@/content/company';

export const metadata: Metadata = { title: 'Privacy', description: 'This website collects no personal data. What happens when you write to us, and your rights.', alternates: { canonical: '/legal/privacy' } };

export default function Privacy() {
  return (
    <div className="paper"><article className="wrap legal">
      <h1>Privacy</h1>
      <p>Updated 28 December 2026</p>
      <h2>This website</h2>
      <p>It has no accounts, cookies, analytics or advertising, and loads nothing from other companies. The contact form doesn’t send or store anything: it writes a message and opens it in your own WhatsApp or email app.</p>
      <p>The company that hosts these pages, Netlify, records technical details of each visit, such as the IP address, to deliver and protect the site.</p>
      <h2>When you write to us</h2>
      <p>We receive what you choose to send, along with your number or email address. We use it to reply and, if we work together, to do the work. We don’t sell it or use it for advertising. WhatsApp and our email provider handle the message under their own policies.</p>
      <p>We delete enquiries that don’t become projects within 24 months.</p>
      <h2>Your rights</h2>
      <p>Under the Nigeria Data Protection Act 2023 you can ask for a copy of what we hold about you, or ask us to correct or delete it. Write to <a href={`mailto:${company.email}`}>{company.email}</a> and we’ll answer within 30 days. You can also complain to the Nigeria Data Protection Commission.</p>
      <h2>Who is responsible</h2>
      <p>{company.legal}, RC {company.rc}, {company.place}.</p>
    </article></div>
  );
}
