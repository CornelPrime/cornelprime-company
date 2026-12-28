import type { Metadata } from 'next';
import { company } from '@/content/company';

export const metadata: Metadata = { title: 'Terms', description: 'Terms for using the Cornelprime website.', alternates: { canonical: '/legal/terms' } };

export default function Terms() {
  return (
    <div className="paper"><article className="wrap legal">
      <h1>Terms</h1>
      <p>Updated 28 December 2026</p>
      <h2>Using this site</h2>
      <p>This website is run by {company.legal}, RC {company.rc}, {company.place}. By using it you accept these terms. Please don’t try to disrupt it or break into it.</p>
      <h2>What it says</h2>
      <p>We describe our work in good faith, but nothing here is professional advice for your situation or an offer. Work for clients is covered by a separate signed agreement.</p>
      <h2>What belongs to us</h2>
      <p>The text, design, logo and code are ours. You can quote and link to them with credit. The <a href="/brand">brand page</a> says how to use the logo. Clients’ names and logos belong to them.</p>
      <h2>Links and liability</h2>
      <p>We aren’t responsible for sites we link to. This site is provided as it is, and as far as the law allows we aren’t liable for losses from using it.</p>
      <h2>Law</h2>
      <p>These terms follow the laws of the Federal Republic of Nigeria.</p>
    </article></div>
  );
}
