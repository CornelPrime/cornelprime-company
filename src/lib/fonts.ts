import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';

/**
 * The company site's personality is geometric and technical, where the
 * portfolio is editorial. Same body and mono faces; the display face is the
 * deliberate divergence (02-design-system.md §1).
 */
export const sans = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });

export const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '700'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

export const mono = JetBrains_Mono({
  subsets: ['latin'], display: 'swap', variable: '--font-jetbrains',
});

export const fontVariables = `${sans.variable} ${display.variable} ${mono.variable}`;
