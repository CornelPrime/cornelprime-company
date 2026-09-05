/**
 * Public media lives on an object-storage host whose address is configuration,
 * not source (ADR-006). next/image cannot allowlist a runtime host at build
 * time, so these render through a plain <img>.
 */
const BASE = (process.env.NEXT_PUBLIC_MEDIA_URL ?? '').replace(/\/$/, '');

export function mediaUrl(storageKey: string): string {
  return BASE ? `${BASE}/${storageKey}` : `/${storageKey}`;
}
