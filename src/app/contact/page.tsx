import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact-form';
import { company } from '@/content/company';

export const metadata: Metadata = { title: 'Contact', description: 'Tell Cornelprime about your project by WhatsApp or email. We reply within one business day.', alternates: { canonical: '/contact' } };

export default function Contact() {
  return (
    <div className="opening contact">
      <div className="wrap">
        <div>
          <h1>Tell us what you’re building</h1>
          <p>We reply within one business day, from someone who can answer technical questions.</p>
          <ul>
            <li><a href={`https://wa.me/${company.whatsapp}`}>WhatsApp {company.phone}</a></li>
            <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
