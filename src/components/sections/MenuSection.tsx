import { useState } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { MenuCategoryFilter } from '@/components/sections/MenuCategoryFilter';
import { MenuDishGrid } from '@/components/sections/MenuDishGrid';
import { Container } from '@/components/ui/Container';
import { MENU_CONTENT } from '@/data/content';
import type { MenuCategoryId, MenuContent } from '@/types';
import { cn } from '@/utils/cn';

interface MenuSectionProps {
  readonly content?: MenuContent;
  readonly className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE, staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const staticVariants: Variants = { hidden: { opacity: 1 }, visible: { opacity: 1 } };

/**
 * Section 04 — a single elevated editorial card (SVG: 1120×277, 8px radius,
 * 48px inner padding, soft 0/8/30 shadow) carrying the menu philosophy.
 */
export function MenuSection({ content = MENU_CONTENT, className }: MenuSectionProps) {
  const reduceMotion = useReducedMotion();
  const card = reduceMotion ? staticVariants : cardVariants;
  const item = reduceMotion ? staticVariants : itemVariants;
  const headingId = `${content.id}-title`;
  const [category, setCategory] = useState<MenuCategoryId>(content.categories[0].id);

  return (
    <section
      id={content.id}
      aria-labelledby={headingId}
      className={cn('bg-surface-base py-20 lg:py-[80px]', className)}
    >
      <Container className="lg:px-20">
        <motion.article
          variants={card}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="rounded-lg bg-surface-elevated p-6 shadow-card sm:p-10 lg:p-12"
        >
          <motion.p
            variants={item}
            className="flex items-center gap-[7px] text-[11px] font-medium uppercase leading-4 tracking-[0.12em] text-brand-accent"
          >
            <span className="tabular-nums">{content.index}</span>
            <span aria-hidden="true" className="h-[1.5px] w-[1.5px] bg-current" />
            <span>{content.eyebrow}</span>
          </motion.p>

          <motion.h2
            id={headingId}
            variants={item}
            className="mt-5 font-serif text-4xl font-normal leading-[1.15] text-brand-primary sm:text-5xl sm:leading-[56px]"
          >
            {content.title}
          </motion.h2>

          <motion.p
            variants={item}
            className="mt-4 max-w-[780px] text-[15px] leading-6 text-ink-body"
          >
            {content.body}
          </motion.p>
        </motion.article>

        <motion.div
          variants={item}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          className="mt-8"
        >
          <MenuCategoryFilter
            categories={content.categories}
            value={category}
            onChange={setCategory}
            label={content.categoriesLabel}
          />
        </motion.div>

        <MenuDishGrid
          dishes={content.dishes}
          category={category}
          askLabel={content.askLabel}
          whatsappNumber={content.whatsappNumber}
          emptyLabel={content.emptyLabel}
          labelledBy={headingId}
          className="mt-8"
        />
      </Container>
    </section>
  );
}
