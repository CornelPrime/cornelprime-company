import Link from 'next/link';
import { Button, Lockup, ThemeToggle } from '@cornelprime/ui';

const NAV = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/team', label: 'Team' },
  { href: '/careers', label: 'Careers' },
  { href: '/insights', label: 'Insights' },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-[var(--container-content)] items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="Cornelprime Technologies, home">
          <Lockup />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-[var(--radius-md)] px-3 py-1.5 text-[0.9rem] text-[var(--fg-muted)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--fg)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild variant="accent" size="sm" className="hidden sm:inline-flex">
            <Link href="/contact">Start a project</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
