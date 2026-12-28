import type { Metadata } from 'next';
import { Board } from '@/components/drawing';
import { Button } from '@/components/site';
import { company, decision, experience, founder, steps } from '@/content/company';
import { services } from '@/content/services';
import { absolute, siteUrl } from '@/lib/env';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const about = {
  '@context': 'https://schema.org', '@type': 'Organization', name: company.name, legalName: company.legal, url: siteUrl,
  logo: absolute('/brand/cornelprime-icon.svg'), slogan: company.motto, foundingDate: '2025-10-08', identifier: `RC ${company.rc}`, email: company.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Abuja', addressCountry: 'NG' },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(about) }} />
      <Board first="whole" play label="A payment app taken apart into four layers: screens, services, records and servers. Each layer comes forward as you scroll.">
        <section className="act act-first" data-view="whole">
          <h1>Software built from first principles</h1>
          <p>We’re a software company in Abuja. This is a payment app, taken apart. We can tell you why every piece is there, and when we build yours, so will your team.</p>
          <div className="actions"><Button href="/contact">Start a project</Button></div>
        </section>
        {services.map((s) => (
          <section className="act" data-view={s.view} key={s.slug}>
            <h2>{s.name}</h2>
            <p>{s.summary}</p>
            <a className="go" href={`/services/${s.slug}`}>What you get<span className="vh"> with {s.name}</span></a>
          </section>
        ))}
      </Board>

      <section className="paper night">
        <div className="wrap split">
          <div>
            <h2>It’s 2am. Something has stopped, and the person who built it has left.</h2>
            <p>Nobody knows why it works, so nobody can say why it stopped. We write the reasons down while we build, and they come with the code.</p>
          </div>
          <figure className="record">
            <div>
              <p className="record-no">Decision {decision.number}</p>
              <h3>{decision.title}</h3>
              <dl>{decision.rows.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
            </div>
            <figcaption>A sample, from the app above.</figcaption>
          </figure>
        </div>
      </section>

      <section className="paper">
        <div className="wrap band">
          <h2>Every stage leaves you something to keep</h2>
          <ol className="steps">
            {steps.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.body}</p><p className="keep">You keep <b>{s.keep.toLowerCase()}</b></p></li>)}
          </ol>
        </div>
      </section>

      <section className="paper">
        <div className="wrap band split who">
          <div>
            <h2>Who does the work</h2>
            <p>Cornelprime is led by {founder.name}, who has spent years leading engineers and building software that has to keep working.</p>
            <a className="go" href="/about">About the company</a>
          </div>
          <dl className="facts">{experience.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        </div>
      </section>
    </>
  );
}
