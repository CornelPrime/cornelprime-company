'use client';

import { usePathname } from 'next/navigation';

const LINKS = [['/services', 'Services'], ['/about', 'About'], ['/contact', 'Contact']] as const;

/** Plain links, so every move between pages gets the same browser transition. */
export function Nav() {
  const path = usePathname();
  return (
    <nav aria-label="Main">
      {LINKS.map(([href, name]) => (
        <a key={href} href={href} aria-current={path === href ? 'page' : path.startsWith(`${href}/`) ? 'true' : undefined}>{name}</a>
      ))}
    </nav>
  );
}
