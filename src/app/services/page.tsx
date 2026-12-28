import type { Metadata } from 'next';
import { Board } from '@/components/drawing';
import { services } from '@/content/services';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Web and mobile products, backends and APIs, cloud and releases, data and AI, architecture advice, and training for engineering teams.',
  alternates: { canonical: '/services' },
};

export default function Services() {
  return (
    <Board first="whole" list label="A payment app taken apart into four layers. The part each service looks after comes forward.">
      <h1>Which part do you need?</h1>
      <ul className="picks">
        {services.map((s) => (
          <li key={s.slug} data-view={s.view}>
            <a href={`/services/${s.slug}`}><b>{s.name}</b><span>{s.line}</span></a>
          </li>
        ))}
      </ul>
    </Board>
  );
}
