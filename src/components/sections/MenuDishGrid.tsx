import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from 'framer-motion';
import { UtensilsCrossed } from 'lucide-react';
import type { MenuCategoryId, MenuDish } from '@/types';
import { cn } from '@/utils/cn';

interface MenuDishGridProps {
  readonly dishes: readonly MenuDish[];
  readonly category: MenuCategoryId;
  readonly emptyLabel: string;
  /** Id of the element labelling the grid (the section heading). */
  readonly labelledBy?: string;
  readonly className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const cardVariants: Variants = {
  hidden: (index: number) => ({
    opacity: 0,
    x: index % 2 === 0 ? -52 : 52,
    y: 28,
  }),
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.9, ease: EASE, delay: Math.min(index, 5) * 0.1 },
  }),
  exit: { opacity: 0, scale: 0.97, transition: { duration: 0.2, ease: 'easeIn' } },
};

const staticVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
  exit: { opacity: 0, transition: { duration: 0 } },
};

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
        alt=""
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
  variants,
}: {
  readonly dish: MenuDish;
  readonly index: number;
  readonly variants: Variants;
}) {
  const revealRef = useRef<HTMLLIElement>(null);
  const inView = useInView(revealRef, { once: true, amount: 0.08, margin: '-40px 0px' });

  return (
    <motion.li
      ref={revealRef}
      layout="position"
      custom={index}
      variants={variants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      exit="exit"
      className="h-full"
    >
      <article
        aria-label={dish.title}
        className={cn(
          'group h-full overflow-hidden rounded-lg bg-surface-elevated shadow-[0_2px_12px_0_rgba(0,0,0,0.03)]',
          'transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-frame',
          'motion-reduce:transition-none motion-reduce:hover:translate-y-0',
        )}
      >
        <DishPhoto image={dish.image} />
      </article>
    </motion.li>
  );
}

/**
 * Section 04 — image-only dish grid under the category chips.
 */
export function MenuDishGrid({
  dishes,
  category,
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
