import { useEffect, useRef, useState, type FocusEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { HeroSliderControls } from '@/components/sections/HeroSliderControls';
import { HERO_AUTOPLAY_MS, HERO_LABELS, HERO_SLIDES } from '@/data/content';
import { useSlider } from '@/hooks/useSlider';
import type { HeroSlide } from '@/types';
import { cn } from '@/utils/cn';

interface HeroSliderProps {
  readonly slides?: readonly HeroSlide[];
  readonly autoplayMs?: number;
  readonly className?: string;
}

interface HeroSlideImageProps {
  readonly slide: HeroSlide;
  readonly eager: boolean;
  /** Duration of the slow "Ken Burns" settle; matches the autoplay interval. */
  readonly zoomMs: number;
}

const CROSSFADE_S = 1.1;

/** Warm the browser cache for neighbouring slides so transitions never flash. */
function usePreloadImages(slides: readonly HeroSlide[], index: number): void {
  useEffect(() => {
    const neighbours = [slides[(index + 1) % slides.length], slides[(index - 1 + slides.length) % slides.length]];
    for (const slide of neighbours) {
      if (!slide) continue;
      const img = new Image();
      img.decoding = 'async';
      if (slide.image.srcSet) img.srcset = slide.image.srcSet;
      img.src = slide.image.src;
    }
  }, [slides, index]);
}

function HeroSlideImage({ slide, eager, zoomMs }: HeroSlideImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState<boolean>(false);

  // Cached images can finish before React attaches `onLoad`.
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <motion.img
      ref={imgRef}
      src={slide.image.src}
      srcSet={slide.image.srcSet}
      sizes="100vw"
      alt={slide.image.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      onLoad={() => setLoaded(true)}
      initial={{ scale: 1.08, opacity: 0 }}
      animate={{ scale: 1, opacity: loaded ? 1 : 0 }}
      transition={{
        scale: { duration: zoomMs / 1000 + CROSSFADE_S, ease: 'linear' },
        opacity: { duration: 0.7, ease: 'easeOut' },
      }}
      className="absolute inset-0 size-full select-none object-cover object-center"
    />
  );
}

/**
 * Full-bleed hero stage (1280×800 design). Crossfading slides with a subtle
 * zoom and scroll parallax, a dark bottom scrim, and the glass "01 / 04"
 * control pill bottom-right. Supports buttons, ←/→ keys and touch swipe.
 */
export function HeroSlider({
  slides = HERO_SLIDES,
  autoplayMs = HERO_AUTOPLAY_MS,
  className,
}: HeroSliderProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const inView = useInView(sectionRef, { amount: 0.35 });

  const { index, count, direction, isAutoplaying, next, prev, pause, resume, swipeHandlers } =
    useSlider({
      count: slides.length,
      autoplayMs: prefersReducedMotion ? null : autoplayMs,
      keyboard: inView,
    });

  // Autoplay only makes sense while the hero is on screen.
  useEffect(() => {
    if (inView) resume('offscreen');
    else pause('offscreen');
  }, [inView, pause, resume]);

  usePreloadImages(slides, index);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  const handleBlur = (event: FocusEvent<HTMLElement>): void => {
    if (!event.currentTarget.contains(event.relatedTarget)) resume('focus');
  };

  const activeSlide = slides[index];
  if (!activeSlide) return null;

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label={HERO_LABELS.region}
      onMouseEnter={() => pause('hover')}
      onMouseLeave={() => resume('hover')}
      onFocus={() => pause('focus')}
      onBlur={handleBlur}
      {...swipeHandlers}
      className={cn(
        'relative isolate w-full touch-pan-y overflow-hidden bg-surface-sunken',
        // 1280×800 stage; fills the viewport under the header, within sane bounds.
        'h-[clamp(520px,calc(100svh-theme(height.header)),800px)]',
        className,
      )}
    >
      {/* Oversized layer so the parallax drift never reveals an edge. */}
      <motion.div
        style={{ y: prefersReducedMotion ? 0 : parallaxY }}
        className="absolute inset-x-0 top-0 h-[112%] will-change-transform"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={activeSlide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} / ${count}: ${activeSlide.label}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: CROSSFADE_S, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0"
          >
            <HeroSlideImage slide={activeSlide} eager={index === 0} zoomMs={autoplayMs} />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-scrim" />

      {/* Announce changes only when the user drives them, not on every autoplay tick. */}
      <p className="sr-only" aria-live={isAutoplaying ? 'off' : 'polite'} aria-atomic="true">
        {`${HERO_LABELS.slide} ${index + 1} / ${count}: ${activeSlide.label}`}
      </p>

      {count > 1 && (
        <HeroSliderControls
          index={index}
          count={count}
          direction={direction}
          onPrev={prev}
          onNext={next}
          prevLabel={HERO_LABELS.prev}
          nextLabel={HERO_LABELS.next}
          className="absolute bottom-6 right-4 z-10 sm:bottom-8 sm:right-10 xl:right-20"
        />
      )}
    </section>
  );
}
