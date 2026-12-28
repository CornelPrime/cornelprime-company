'use client';

import { Children, useEffect, useRef, useState, type ReactNode } from 'react';
import { Drawing } from '@/drawing/engine';
import type { ViewName } from '@/drawing/views';

const HELLO = 'An example app. No real money moves.';

/**
 * The drawing, with text over it. Each child marked data-view says which part
 * to look at while it is being read or, in a list, pointed at.
 */
export function Board({ first, label, play, list, children }: { first: ViewName; label: string; play?: boolean; list?: boolean; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), drawing = useRef<Drawing>(null);
  const parts = Children.toArray(children);
  const [said, setSaid] = useState(HELLO), [off, setOff] = useState(false);

  useEffect(() => {
    const el = root.current!, view = canvas.current!, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, narrow = matchMedia('(max-width: 900px)');
    const d = new Drawing(view, calm), stop = new AbortController(), on = { signal: stop.signal, passive: true };
    drawing.current = d;
    const fit = (): void => {
      d.frame = narrow.matches ? { x: 0.5, y: 0.5, w: 0.94, h: 0.98, labels: false } : { x: 0.655, y: play ? 0.445 : 0.5, w: 0.5, h: play ? 0.88 : 0.92, labels: true };
      d.redraw();
    };
    fit();
    d.show(first);
    const spots = [...el.querySelectorAll<HTMLElement>('[data-view]')], look = (part: HTMLElement): void => d.show(part.dataset.view as ViewName);
    const reading = new IntersectionObserver((seen) => { for (const s of seen) if (s.isIntersecting) look(s.target as HTMLElement); }, { rootMargin: narrow.matches ? '-70% 0px -29% 0px' : '-54% 0px -45% 0px' });
    if (list && !narrow.matches) for (const p of spots) for (const e of ['pointerenter', 'focusin'] as const) p.addEventListener(e, () => look(p), on);
    else spots.forEach((p) => reading.observe(p));
    const near = new IntersectionObserver(([e]) => d.visible(!!e?.isIntersecting));
    near.observe(view);
    const size = new ResizeObserver(fit);
    size.observe(view);
    addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') d.point((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); }, on);
    void document.fonts.ready.then(() => d.redraw());
    return () => { stop.abort(); reading.disconnect(); near.disconnect(); size.disconnect(); d.stop(); };
  }, [first, list, play]);

  return (
    <div className={list ? 'board board-list' : 'board'} ref={root}>
      <div className="sheet"><canvas ref={canvas} role="img" aria-label={label} /></div>
      <div className="acts">
        {parts[0]}
        {play && (
          <div className="play">
            <button type="button" className="btn" onClick={() => drawing.current?.pay(setSaid)}>Send ₦25,000</button>
            <button type="button" className="btn btn-line" aria-pressed={off} onClick={() => { drawing.current?.power(!off); setOff(!off); setSaid(off ? 'The server is back.' : 'One server is off. Now send some money.'); }}>
              {off ? 'Switch it back on' : 'Switch off a server'}
            </button>
            <p role="status">{said}</p>
          </div>
        )}
        {parts.slice(1)}
      </div>
    </div>
  );
}
