import type { Metadata } from 'next';
import { Construction } from '@/components/construction';
import { company, experience, founder } from '@/content/company';

export const metadata: Metadata = {
  title: 'About',
  description: `${company.legal} is a software company registered in Abuja, Nigeria, and led by ${founder.name}.`,
  alternates: { canonical: '/about' },
};

const RULES: [string, string][] = [
  ['We write our decisions down', 'Every important choice is recorded with its reason and its cost, so nobody has to guess later.'],
  ['We’ll tell you when you need less', 'If a smaller thing solves the problem, we say so before we invoice for the bigger one.'],
  ['We plan for the day we leave', 'Accounts are in your name, the steps are written down, and your team can carry on without us.'],
];

export default function About() {
  return (
    <>
      <div className="opening">
        <div className="wrap split">
          <div>
            <h1>A software company that can explain itself</h1>
            <p>Too much software is delivered without anyone able to say why it was built that way. The bill for that arrives later. We started Cornelprime to work differently.</p>
          </div>
          <Construction />
        </div>
      </div>
      <div className="paper">
      <section className="band wrap">
        <h2>What you can hold us to</h2>
        <dl className="gets gets-3">{RULES.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>
      <section className="band wrap halves">
        <h2>Led by {founder.name}</h2>
        <div className="prose">
          <p>Cornelius is an engineering manager and software architect. Before and alongside Cornelprime, that has meant:</p>
          <dl className="facts">{experience.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          <p>Cornelprime is a small, founder-led company. When a project needs more hands we bring in specialists we know, and tell you who they are.</p>
          <p className="links"><a className="go" href={founder.site}>See Cornelius’s own work</a><a className="go" href={founder.linkedin}>LinkedIn</a></p>
        </div>
      </section>
      <section className="band wrap halves">
        <h2>For your records</h2>
        <dl className="facts">
          <div><dt>Registered name</dt><dd>{company.legal}</dd></div>
          <div><dt>RC number</dt><dd>{company.rc}</dd></div>
          <div><dt>Incorporated</dt><dd>{company.incorporated}</dd></div>
          <div><dt>Company type</dt><dd>{company.type}</dd></div>
          <div><dt>Anti-money-laundering</dt><dd>Registered with SCUML</dd></div>
          <div><dt>Based in</dt><dd>{company.place}</dd></div>
        </dl>
      </section>
      </div>
    </>
  );
}
