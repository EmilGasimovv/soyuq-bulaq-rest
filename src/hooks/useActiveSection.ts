import { useEffect, useState } from 'react';

interface UseActiveSectionOptions {
  /** Offset (px) from the viewport top that counts as "reached", e.g. header height. */
  readonly offset?: number;
}

/**
 * Scroll-spy: returns the id of the section currently under the header line,
 * or `null` when none of the sections are in view (e.g. at the very top).
 */
export function useActiveSection<T extends string>(
  ids: readonly T[],
  { offset = 96 }: UseActiveSectionOptions = {},
): T | null {
  const [activeId, setActiveId] = useState<T | null>(null);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return undefined;

    const visible = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        }

        let next: T | null = null;
        let bestTop = Number.NEGATIVE_INFINITY;
        for (const id of ids) {
          const top = visible.get(id);
          if (top !== undefined && top <= offset + 1 && top > bestTop) {
            bestTop = top;
            next = id;
          }
        }
        // Fall back to the first visible section if none has crossed the line yet.
        if (next === null) next = ids.find((id) => visible.has(id)) ?? null;
        setActiveId(next);
      },
      { rootMargin: `-${offset}px 0px -40% 0px`, threshold: [0, 0.25, 0.5, 1] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids, offset]);

  return activeId;
}
