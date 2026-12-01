import { ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

type ArrowSide = 'prev' | 'next';

interface HeroSliderControlsProps {
  readonly onPrev: () => void;
  readonly onNext: () => void;
  readonly prevLabel: string;
  readonly nextLabel: string;
  readonly className?: string;
}

interface ArrowButtonProps {
  readonly side: ArrowSide;
  readonly label: string;
  readonly onClick: () => void;
}

const ARROW_ICON: Record<ArrowSide, LucideIcon> = {
  prev: ChevronLeft,
  next: ChevronRight,
};

/**
 * Transparent glass arrow. Sits quietly at reduced opacity, becomes clearer
 * while the hero is hovered (`group/hero` on the slider) and fully solid when
 * the arrow itself is hovered or focused.
 */
function ArrowButton({ side, label, onClick }: ArrowButtonProps) {
  const Icon = ARROW_ICON[side];

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        'group/arrow pointer-events-auto grid size-12 place-items-center rounded-full sm:size-14',
        'border border-white/25 bg-white/5 text-white backdrop-blur-sm',
        'opacity-60 transition-[opacity,background-color,border-color,transform] duration-300 ease-out',
        'group-hover/hero:opacity-90',
        'hover:!opacity-100 hover:border-white/60 hover:bg-white/20 active:scale-95',
        'focus-visible:!opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80',
      )}
    >
      <Icon
        aria-hidden="true"
        strokeWidth={1.5}
        className={cn(
          'size-6 transition-transform duration-300 ease-out',
          side === 'prev' ? 'group-hover/arrow:-translate-x-0.5' : 'group-hover/arrow:translate-x-0.5',
        )}
      />
    </button>
  );
}

/** Previous / next arrows pinned to the left and right edges of the hero. */
export function HeroSliderControls({
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
  className,
}: HeroSliderControlsProps) {
  return (
    <div
      className={cn(
        'pointer-events-none flex items-center justify-between px-4 sm:px-8 xl:px-12',
        className,
      )}
    >
      <ArrowButton side="prev" label={prevLabel} onClick={onPrev} />
      <ArrowButton side="next" label={nextLabel} onClick={onNext} />
    </div>
  );
}
