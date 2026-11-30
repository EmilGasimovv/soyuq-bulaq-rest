import { useEffect, type RefObject } from 'react';

/** Calls `handler` on pointerdown outside every element in `refs`. */
export function useClickOutside(
  refs: ReadonlyArray<RefObject<HTMLElement | null>>,
  handler: () => void,
  enabled = true,
): void {
  useEffect(() => {
    if (!enabled) return undefined;

    const onPointerDown = (event: PointerEvent): void => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      const inside = refs.some((ref) => ref.current?.contains(target) ?? false);
      if (!inside) handler();
    };

    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [refs, handler, enabled]);
}
