import type { MouseEvent } from "react";

/**
 * Handles a link to the address already in the URL. Next.js would not scroll, and would keep
 * the hash for the next navigation, which then opens the new page at that section.
 */
export function scrollIfCurrent(event: MouseEvent, href: string) {
  const { pathname, hash } = window.location;
  if (pathname + hash !== href) return;
  event.preventDefault();
  if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  else window.scrollTo({ top: 0 });
}
