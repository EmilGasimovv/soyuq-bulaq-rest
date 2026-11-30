import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { MessageSquareText, UtensilsCrossed } from 'lucide-react';
import type { MenuCategoryId, MenuDish } from '@/types';
import { cn } from '@/utils/cn';

interface MenuDishGridProps {
  readonly dishes: readonly MenuDish[];
  readonly category: MenuCategoryId;
  readonly askLabel: string;
  readonly whatsappNumber: string;
  readonly emptyLabel: string;
  /** Id of the element labelling the grid (the section heading). */
  readonly labelledBy?: string;
  readonly className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE, delay: Math.min(index, 5) * 0.07 },
  }),
  exit: { opacity: 0, scale: 0.97, transition: { duration: 0.2, ease: 'easeIn' } },
};

const staticVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
  exit: { opacity: 0, transition: { duration: 0 } },
};

function buildWhatsAppHref(number: string, dishTitle: string): string {
  const text = `Salam! "${dishTitle}" təamı barədə məlumat almaq istəyirəm.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

function DishPhoto({ image }: { readonly image: MenuDish['image'] }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState<boolean>(false);

  // Cached images can finish before React attaches `onLoad`.
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <div className="relative h-52 overflow-hidden bg-surface-muted">
      <img
        ref={imgRef}
        src={image.src}
        srcSet={image.srcSet}
        sizes="(min-width: 1024px) 355px, (min-width: 640px) 50vw, 100vw"
        alt={image.alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn(
          'h-full w-full object-cover transition-[opacity,transform] duration-1000 ease-out',
          'group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100',
          loaded ? 'opacity-100' : 'opacity-0',
        )}
      />
    </div>
  );
}

function DishCard({
  dish,
  index,
  askLabel,
  whatsappNumber,
  variants,
}: {
  readonly dish: MenuDish;
  readonly index: number;
  readonly askLabel: string;
  readonly whatsappNumber: string;
  readonly variants: Variants;
}) {
  const titleId = `dish-${dish.id}-title`;

  return (
    <motion.li
      layout="position"
      custom={index}
      variants={variants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="h-full"
    >
      <article
        aria-labelledby={titleId}
        className={cn(
          'group flex h-full flex-col overflow-hidden rounded-lg bg-surface-elevated shadow-[0_2px_12px_0_rgba(0,0,0,0.03)]',
          'transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-frame',
          'motion-reduce:transition-none motion-reduce:hover:translate-y-0',
        )}
      >
        <DishPhoto image={dish.image} />

        <div className="flex flex-1 flex-col p-4">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-[11px] font-semibold uppercase leading-4 tracking-[0.1em] text-brand-accent">
              {dish.categoryLabel}
            </p>
            <p className="shrink-0 text-xs leading-4 text-[#727974] tabular-nums">{dish.meta}</p>
          </div>

          <h3 id={titleId} className="mt-2 font-serif text-[22px] leading-7 text-ink-primary sm:text-2xl sm:leading-8">
            {dish.title}
          </h3>

          <p className="mt-2 text-[13px] leading-[22px] text-ink-body">{dish.description}</p>

          <div aria-hidden="true" className="min-h-4 flex-1" />

          <a
            href={buildWhatsAppHref(whatsappNumber, dish.title)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${dish.title} — ${askLabel} (yeni pəncərədə açılır)`}
            className={cn(
              'inline-flex h-7 w-full items-center justify-center gap-2 rounded-sm bg-surface-muted text-sm font-medium text-brand-primary',
              'transition-colors duration-200 hover:bg-surface-muted-hover',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2',
              'active:scale-[0.99]',
            )}
          >
            <MessageSquareText aria-hidden="true" strokeWidth={2} className="size-3.5" />
            {askLabel}
          </a>
        </div>
      </article>
    </motion.li>
  );
}

/**
 * Section 04 — dish grid under the category chips (SVG: 3×2 cards, 28px gap).
 * Cards re-flow with a layout animation when the active category changes.
 */
export function MenuDishGrid({
  dishes,
  category,
  askLabel,
  whatsappNumber,
  emptyLabel,
  labelledBy,
  className,
}: MenuDishGridProps) {
  const reduceMotion = useReducedMotion();
  const variants = reduceMotion ? staticVariants : cardVariants;

  const visibleDishes = useMemo<readonly MenuDish[]>(
    () => (category === 'all' ? dishes : dishes.filter((dish) => dish.category === category)),
    [dishes, category],
  );

  return (
    <div className={className}>
      <p aria-live="polite" className="sr-only">
        {visibleDishes.length > 0 ? `${visibleDishes.length} təam göstərilir` : emptyLabel}
      </p>

      <motion.ul
        layout={!reduceMotion}
        aria-labelledby={labelledBy}
        className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleDishes.map((dish, index) => (
            <DishCard
              key={dish.id}
              dish={dish}
              index={index}
              askLabel={askLabel}
              whatsappNumber={whatsappNumber}
              variants={variants}
            />
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {visibleDishes.length === 0 && (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="flex flex-col items-center gap-3 rounded-lg bg-surface-elevated px-6 py-14 text-center shadow-[0_2px_12px_0_rgba(0,0,0,0.03)]"
          >
            <UtensilsCrossed aria-hidden="true" strokeWidth={1.5} className="size-6 text-ink-muted" />
            <p className="text-sm text-ink-body">{emptyLabel}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
