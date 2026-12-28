import type { Metadata } from 'next';
import { Logo } from '@/components/logo';
import { Construction } from '@/components/construction';
import { absolute } from '@/lib/env';

export const metadata: Metadata = { title: 'Logo and brand', description: 'Download the Cornelprime logo and the “Powered by Cornelprime” badge.', alternates: { canonical: '/brand' } };

const FILES = [
  ['cornelprime-logo.svg', 'Logo', 'on-white'], ['cornelprime-logo-white.svg', 'Logo for dark backgrounds', 'on-ink'],
  ['cornelprime-icon.svg', 'Icon', 'on-white'], ['powered-by-cornelprime.svg', 'Powered-by badge', 'on-white'], ['powered-by-cornelprime-white.svg', 'Powered-by badge for dark backgrounds', 'on-ink'],
] as const;

export default function Brand() {
  return (
    <>
      <div className="opening">
        <div className="wrap top"><h1 className="vh">The Cornelprime logo</h1><div className="brand-hero"><Logo height={200} /></div></div>
      </div>
      <div className="paper">
      <section className="band wrap halves">
        <h2>The name, with a prime in it</h2>
        <div className="prose">
          <p>The logo is the name, and every letter is drawn for it. The dot on the i is ′, the mark called a prime. Where the name won’t fit, use the icon: a C with the same prime in its opening.</p>
          <p>Use white and lime on evergreen, or evergreen and mid green on white. In one colour, the prime matches the letters. Leave space all round as wide as the C, and use the icon when the name would be under 90 pixels wide.</p>
        </div>
      </section>
      <div className="wrap"><div className="plate"><Construction /></div></div>
      <section className="band wrap">
        <h2>Colours</h2>
        <ul className="swatches"><li className="s-ground"><b>Evergreen</b>#0C5A43</li><li className="s-ink"><b>Night green</b>#07231B</li><li className="s-hi"><b>Lime</b>#C4F26B</li><li className="s-tint"><b>Paper</b>#EFF3EC</li><li className="s-white"><b>White</b>#FFFFFF</li></ul>
      </section>
      <section className="band wrap">
        <h2>Downloads</h2>
        <ul className="files">{FILES.map(([f, name, bg]) => <li key={f}><span className={bg}><img src={`/brand/${f}`} alt="" /></span><a href={`/brand/${f}`} download>{name}<span className="vh">, SVG</span></a></li>)}</ul>
      </section>
      <section className="band wrap halves">
        <h2>On sites we build</h2>
        <div className="prose">
          <p>Put the badge in the footer, linked to our front page. Copy the file into the site so it keeps loading whatever happens to ours.</p>
          <pre><code>{`<a href="${absolute('/')}">\n  <img src="powered-by-cornelprime.svg"\n       alt="Powered by Cornelprime" height="28">\n</a>`}</code></pre>
        </div>
      </section>
      </div>
    </>
  );
}
