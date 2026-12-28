import type { ReactNode } from 'react';
import { company } from '@/content/company';
import { services } from '@/content/services';
import { Logo, Mark } from './logo';
import { Nav } from './nav';

export function Button({ href, line, children }: { href: string; line?: boolean; children: ReactNode }) {
  return <a href={href} className={line ? 'btn btn-line' : 'btn'}>{children}</a>;
}

export function Header() {
  return (
    <header className="head">
      <div className="wrap">
        <a href="/" className="head-logo" aria-label="Cornelprime, home"><Logo height={36} /><Mark size={34} /></a>
        <Nav />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-ask">
          <h2>Tell us what you’re building</h2>
          <div>
            <p>A few lines are enough to start. We reply within one business day.</p>
            <Button href="/contact">Start a project</Button>
          </div>
        </div>
        <div className="foot-links">
          <Mark size={104} />
          <ul>{services.map((s) => <li key={s.slug}><a href={`/services/${s.slug}`}>{s.name}</a></li>)}</ul>
          <ul>
            <li><a href="/about">About</a></li><li><a href="/brand">Logo and brand</a></li>
            <li><a href="/legal/privacy">Privacy</a></li><li><a href="/legal/terms">Terms</a></li>
          </ul>
          <ul>
            <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li><a href={`tel:${company.phone.replace(/ /g, '')}`}>{company.phone}</a></li>
            <li>{company.place}</li>
          </ul>
        </div>
        <p className="foot-end"><span>© 2026 {company.legal}</span><span>RC {company.rc}</span></p>
      </div>
    </footer>
  );
}
