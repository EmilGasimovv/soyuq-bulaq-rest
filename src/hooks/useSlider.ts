import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';

export type SlideDirection = 1 | -1;

/** Independent reasons autoplay can be held; it only runs when none are active. */
export type SliderPauseReason = 'hover' | 'focus' | 'hidden' | 'offscreen';

export interface UseSliderOptions {
  readonly count: number;
  readonly initialIndex?: number;
  /** Wrap from last → first (and back). Default `true`. */
  readonly loop?: boolean;
  /** Autoplay interval in ms. `null`/`undefined` disables autoplay. */
  readonly autoplayMs?: number | null;
  /**
   * Listen for ArrowLeft / ArrowRight on the window. Pass a boolean derived from
   * visibility (e.g. "slider is in view") so arrows don't hijack the whole page.
   */
  readonly keyboard?: boolean;
  /** Minimum horizontal travel (px) for a touch gesture to count as a swipe. */
  readonly swipeThreshold?: number;
}

export interface SliderSwipeHandlers {
  readonly onPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
  readonly onPointerUp: (event: ReactPointerEvent<HTMLElement>) => void;
  readonly onPointerCancel: () => void;
}

export interface UseSliderResult {
  readonly index: number;
  readonly count: number;
  readonly direction: SlideDirection;
  readonly isPaused: boolean;
  readonly isAutoplaying: boolean;
  readonly next: () => void;
  readonly prev: () => void;
  readonly goTo: (target: number) => void;
  readonly pause: (reason: SliderPauseReason) => void;
  readonly resume: (reason: SliderPauseReason) => void;
  readonly swipeHandlers: SliderSwipeHandlers;
}

interface SliderPosition {
  readonly index: number;
  readonly direction: SlideDirection;
}

interface PointerOrigin {
  readonly id: number;
  readonly x: number;
  readonly y: number;
}

/** Elements that own arrow keys themselves — never steal navigation from them. */
const ARROW_KEY_OWNERS =
  'input, textarea, select, [contenteditable="true"], [role="dialog"], [role="menu"], [role="listbox"], [role="radiogroup"], [role="slider"], [role="tablist"]';

function wrapIndex(value: number, count: number): number {
  return ((value % count) + count) % count;
}

function clampIndex(value: number, count: number): number {
  return Math.min(Math.max(value, 0), count - 1);
}

/**
 * Headless slider state: index + travel direction, looping, autoplay with
 * multi-reason pausing, global arrow-key support and touch swipe.
 */
export function useSlider({
  count,
  initialIndex = 0,
  loop = true,
  autoplayMs = null,
  keyboard = true,
  swipeThreshold = 48,
}: UseSliderOptions): UseSliderResult {
  const safeCount = Math.max(count, 1);

  const [position, setPosition] = useState<SliderPosition>(() => ({
    index: clampIndex(initialIndex, safeCount),
    direction: 1,
  }));
  const [pauseReasons, setPauseReasons] = useState<ReadonlySet<SliderPauseReason>>(
    () => new Set(),
  );
  const pointerOrigin = useRef<PointerOrigin | null>(null);

  const resolve = useCallback(
    (target: number): number => (loop ? wrapIndex(target, safeCount) : clampIndex(target, safeCount)),
    [loop, safeCount],
  );

  const next = useCallback(() => {
    setPosition((current) => ({ index: resolve(current.index + 1), direction: 1 }));
  }, [resolve]);

  const prev = useCallback(() => {
    setPosition((current) => ({ index: resolve(current.index - 1), direction: -1 }));
  }, [resolve]);

  const goTo = useCallback(
    (target: number) => {
      setPosition((current) => {
        const index = resolve(target);
        if (index === current.index) return current;
        return { index, direction: index > current.index ? 1 : -1 };
      });
    },
    [resolve],
  );

  const pause = useCallback((reason: SliderPauseReason) => {
    setPauseReasons((current) => {
      if (current.has(reason)) return current;
      const updated = new Set(current);
      updated.add(reason);
      return updated;
    });
  }, []);

  const resume = useCallback((reason: SliderPauseReason) => {
    setPauseReasons((current) => {
      if (!current.has(reason)) return current;
      const updated = new Set(current);
      updated.delete(reason);
      return updated;
    });
  }, []);

  // Keep the index valid if the slide list shrinks.
  useEffect(() => {
    setPosition((current) =>
      current.index < safeCount ? current : { index: safeCount - 1, direction: -1 },
    );
  }, [safeCount]);

  const isPaused = pauseReasons.size > 0;
  const isAutoplaying = autoplayMs !== null && autoplayMs > 0 && safeCount > 1 && !isPaused;

  // Autoplay: re-armed on every index change, so manual navigation restarts the timer.
  useEffect(() => {
    if (!isAutoplaying || autoplayMs === null) return undefined;
    const timer = window.setTimeout(next, autoplayMs);
    return () => window.clearTimeout(timer);
  }, [isAutoplaying, autoplayMs, next, position.index]);

  // Don't advance in a background tab.
  useEffect(() => {
    const sync = (): void => {
      if (document.visibilityState === 'hidden') pause('hidden');
      else resume('hidden');
    };
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, [pause, resume]);

  useEffect(() => {
    if (!keyboard || safeCount < 2) return undefined;

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      const target = event.target;
      if (target instanceof Element && target.closest(ARROW_KEY_OWNERS)) return;

      event.preventDefault();
      if (event.key === 'ArrowRight') next();
      else prev();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [keyboard, safeCount, next, prev]);

  const swipeHandlers = useMemo<SliderSwipeHandlers>(
    () => ({
      onPointerDown: (event) => {
        // Mouse users get the buttons; swipe is for touch and pen.
        if (event.pointerType === 'mouse' || !event.isPrimary) return;
        pointerOrigin.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
      },
      onPointerUp: (event) => {
        const origin = pointerOrigin.current;
        pointerOrigin.current = null;
        if (!origin || origin.id !== event.pointerId) return;

        const dx = event.clientX - origin.x;
        const dy = event.clientY - origin.y;
        // Require a mostly-horizontal gesture so vertical page scrolling never flips slides.
        if (Math.abs(dx) < swipeThreshold || Math.abs(dx) < Math.abs(dy) * 1.2) return;
        if (dx < 0) next();
        else prev();
      },
      onPointerCancel: () => {
        pointerOrigin.current = null;
      },
    }),
    [next, prev, swipeThreshold],
  );

  return {
    index: position.index,
    count: safeCount,
    direction: position.direction,
    isPaused,
    isAutoplaying,
    next,
    prev,
    goTo,
    pause,
    resume,
    swipeHandlers,
  };
}
