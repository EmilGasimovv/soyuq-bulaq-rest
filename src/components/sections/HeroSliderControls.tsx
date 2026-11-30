import type { ReactNode } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { SlideDirection } from '@/hooks/useSlider';
import { cn } from '@/utils/cn';

interface HeroSliderControlsProps {
  readonly index: number;
  readonly count: number;
  readonly direction: SlideDirection;
  readonly onPrev: () => void;
  readonly onNext: () => void;
  readonly prevLabel: string;
  readonly nextLabel: string;
  readonly className?: string;
}

interface ControlButtonProps {
  readonly label: string;
  readonly onClick: () => void;
  readonly children: ReactNode;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Vertical "odometer" roll for the active number, following travel direction. */
const digitVariants: Variants = {
  enter: (direction: SlideDirection) => ({ y: direction > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { y: '0%', opacity: 1 },
  exit: (direction: SlideDirection) => ({ y: direction > 0 ? '-100%' : '100%', opacity: 0 }),
};

function formatIndex(value: number): string {
  return String(value).padStart(2, '0');
}

function ControlButton({ label, onClick, children }: ControlButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        'grid size-7 shrink-0 place-items-center rounded-control bg-white/10 text-white',
        'transition-[background-color,transform] duration-200 ease-out',
        'hover:bg-white/20 active:scale-90',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80',
      )}
    >
      {children}
    </button>
  );
}

/**
 * Bottom-right glass pill from the hero mockup: "01 / 04" counter, position
 * bar and previous/next buttons.
 */
export function HeroSliderControls({
  index,
  count,
  direction,
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
  className,
}: HeroSliderControlsProps) {
  const current = formatIndex(index + 1);
  const progress = count > 0 ? (index + 1) / count : 0;

  return (
    <div
      className={cn(
        'flex h-[38px] items-center gap-2 rounded-control border border-white/20 bg-black/40 py-[5px] pl-[18px] pr-[17px]',
        'shadow-cta backdrop-blur-md',
        className,
      )}
    >
      {/* Visual counter; the accessible equivalent lives in the slider's live region. */}
      <p
        aria-hidden="true"
        className="mr-0.5 flex items-center gap-[0.35em] font-sans text-sm font-medium leading-none tabular-nums text-white"
      >
        <span className="relative inline-flex h-[1.15em] overflow-hidden">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.span
              key={current}
              custom={direction}
              variants={digitVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="inline-flex items-center"
            >
              {current}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="text-white/90">/</span>
        <span>{formatIndex(count)}</span>
      </p>

      <div aria-hidden="true" className="relative h-1 w-12 shrink-0 overflow-hidden rounded-full bg-white/20">
        <motion.div
          className="absolute inset-y-0 left-0 w-full origin-left bg-white"
          initial={false}
          animate={{ scaleX: progress }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        />
      </div>

      <ControlButton label={prevLabel} onClick={onPrev}>
        <ChevronLeft aria-hidden="true" className="size-4" strokeWidth={2.25} />
      </ControlButton>
      <ControlButton label={nextLabel} onClick={onNext}>
        <ChevronRight aria-hidden="true" className="size-4" strokeWidth={2.25} />
      </ControlButton>
    </div>
  );
}
