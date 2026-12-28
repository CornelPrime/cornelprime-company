import type { Metadata } from 'next';
import { Construction } from '@/components/construction';
import { Button } from '@/components/site';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="opening">
      <div className="wrap split">
        <div>
          <h1>This page was never drawn</h1>
          <p>The address may have changed, or have a typing mistake in it.</p>
          <div className="actions"><Button href="/">Front page</Button><Button href="/services" line>Services</Button></div>
        </div>
        <Construction unfinished />
      </div>
    </div>
  );
}
