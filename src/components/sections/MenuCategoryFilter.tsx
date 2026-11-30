import { useId, useRef, type KeyboardEvent } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import type { MenuCategory, MenuCategoryId } from '@/types';
import { cn } from '@/utils/cn';

interface MenuCategoryFilterProps {
  readonly categories: readonly MenuCategory[];
  readonly value: MenuCategoryId;
  readonly onChange: (id: MenuCategoryId) => void;
  /** Accessible name for the chip group. */
  readonly label: string;
  readonly className?: string;
}

const PILL_SPRING = { type: 'spring', stiffness: 460, damping: 38, mass: 0.9 } as const;

/**
 * Single-select category chip bar (SVG: 28px-tall chips, 12px radius, 4px gap;
 * active `#325346` / white, idle `#F1EDE5` / `#414844`).
 *
 * Implemented as a WAI-ARIA radio group with roving tabindex: one Tab stop,
 * Arrow keys / Home / End move and select. The active fill is a shared-layout
 * pill that glides between chips. Overflows horizontally on narrow screens.
 */
export function MenuCategoryFilter({
  categories,
  value,
  onChange,
  label,
  className,
}: MenuCategoryFilterProps) {
  const groupId = useId();
  const reduceMotion = useReducedMotion();
  const chipRefs = useRef<Map<MenuCategoryId, HTMLButtonElement>>(new Map());

  const select = (id: MenuCategoryId): void => {
    const chip = chipRefs.current.get(id);
    chip?.focus();
    chip?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'nearest',
    });
    if (id !== value) onChange(id);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    const current = categories.findIndex((category) => category.id === value);
    const last = categories.length - 1;
    let next: number;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        next = current >= last ? 0 : current + 1;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        next = current <= 0 ? last : current - 1;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = last;
        break;
      default:
        return;
    }

    event.preventDefault();
    const target = categories[next];
    if (target) select(target.id);
  };

  return (
    <LayoutGroup id={groupId}>
      <div
        role="radiogroup"
        aria-label={label}
        onKeyDown={handleKeyDown}
        className={cn(
          // 36px track (SVG frame) — leaves room for focus rings while scrolling.
          '-mx-4 flex min-h-9 snap-x snap-mandatory items-start gap-1 overflow-x-auto px-4 pb-2 pt-0.5',
          '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0',
          className,
        )}
      >
        {categories.map((category) => {
          const isActive = category.id === value;
          return (
            <button
              key={category.id}
              ref={(node) => {
                if (node) chipRefs.current.set(category.id, node);
                else chipRefs.current.delete(category.id);
              }}
              type="button"
              role="radio"
              aria-checked={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => select(category.id)}
              className={cn(
                'group relative isolate h-7 shrink-0 snap-start whitespace-nowrap rounded-control px-4',
                'font-sans text-sm font-medium leading-none',
                'transition-[color,transform] duration-200 ease-out active:scale-[0.97]',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base',
                isActive ? 'text-white' : 'text-ink-body hover:text-brand-primary',
              )}
            >
              {/* Idle fill — always present so chips keep their shape under the pill. */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-20 rounded-control bg-surface-muted transition-colors duration-200 group-hover:bg-surface-muted-hover"
              />
              {isActive && (
                <motion.span
                  layoutId="menu-category-pill"
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rounded-control bg-brand-primary group-hover:bg-brand-primary-hover"
                  transition={reduceMotion ? { duration: 0 } : PILL_SPRING}
                />
              )}
              {category.label}
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
