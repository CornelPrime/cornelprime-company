import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Board } from '@/components/drawing';
import { Button } from '@/components/site';
import { services } from '@/content/services';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = (): { slug: string }[] => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params, s = services.find((x) => x.slug === slug);
  return s ? { title: s.name, description: s.summary, alternates: { canonical: `/services/${slug}` } } : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params, i = services.findIndex((x) => x.slug === slug), s = services[i];
  if (!s) notFound();
  const next = services[(i + 1) % services.length]!;
  return (
    <>
      <Board first={s.view} label={s.alt}>
        <section className="act act-first" data-view={s.view}>
          <h1>{s.name}</h1>
          <p>{s.summary}</p>
          <div className="actions"><Button href="/contact">Start a project</Button></div>
        </section>
      </Board>
      <div className="paper">
      <section className="band wrap halves">
        <h2>You might need this if</h2>
        <ul className="signs">{s.when.map((w) => <li key={w}>{w}</li>)}</ul>
      </section>
      <section className="band wrap">
        <h2>What you get</h2>
        <dl className="gets">{s.get.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        <p className="tools"><span>What we work with</span> {s.tools}</p>
      </section>
      <section className="band wrap halves">
        <h2>Before you ask</h2>
        <dl className="qa">{s.questions.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
      </section>
      </div>
      <a className="next" href={`/services/${next.slug}`}>
        <span className="wrap"><span>Next: <b>{next.name}</b></span></span>
      </a>
    </>
  );
}
