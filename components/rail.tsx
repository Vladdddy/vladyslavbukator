"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

/** Where each rail was left, so coming back from a case study doesn't rewind it. */
const positions = new Map<string, number>();

/** Below `lg` the cards sit on one line that swipes edge to edge; from `lg` they form a grid. */
export function Rail({ id, className = "", children }: { id: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    ref.current!.scrollLeft = positions.get(id) ?? 0;
  }, [id]);

  return (
    <ul
      ref={ref}
      onScroll={(e) => positions.set(id, e.currentTarget.scrollLeft)}
      // The bottom padding leaves room for the cards' shadow, which the scroll area would cut off.
      className={`no-scrollbar flex gap-4 max-lg:-mx-(--gutter) max-lg:-mb-12 max-lg:snap-x max-lg:snap-mandatory max-lg:scroll-px-(--gutter) max-lg:overflow-x-auto max-lg:overscroll-x-contain max-lg:px-(--gutter) max-lg:pb-12 lg:grid ${className}`}
    >
      {children}
    </ul>
  );
}
