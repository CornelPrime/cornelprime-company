import { C, TICK } from './logo';

/** The icon as a drawing: its guides, its outline, then its ink. */
export function Construction({ unfinished }: { unfinished?: boolean }) {
  return (
    <svg className={unfinished ? 'construction unfinished' : 'construction'} viewBox="-16 -14 112 104" aria-hidden="true">
      <g className="guide"><path pathLength="1" d="M-12 0H92" /><path pathLength="1" d="M-12 70H92" /><path pathLength="1" d="M0 -10V82" /><path pathLength="1" d="M70 -10V82" /><path pathLength="1" d="M47 -10V82" /><path pathLength="1" d="M-12 14H92" /><path pathLength="1" d="M-12 56H92" /><circle pathLength="1" cx="32" cy="32" r="32" /><circle pathLength="1" cx="32" cy="38" r="32" /></g>
      <g className="dims"><path pathLength="1" d="M0 80H70" /><path pathLength="1" d="M0 78V82M70 78V82" /><path pathLength="1" d="M82 0V38" /><path pathLength="1" d="M80 0H84M80 38H84" /><text x="35" y="86.5" textAnchor="middle">70</text><text x="86" y="20.5">38</text></g>
      {!unfinished && <><path className="ink-c" d={C} /><path className="ink-tick" d={TICK} /></>}
      <path className="outline" pathLength="1" d={C} />
      {!unfinished && <path className="outline tick" pathLength="1" d={TICK} />}
    </svg>
  );
}
