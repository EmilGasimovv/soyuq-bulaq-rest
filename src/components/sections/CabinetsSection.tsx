import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, type Variants } from 'framer-motion';
import { MessageSquareText, Users } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { CABINETS_CONTENT } from '@/data/content';
import type { CabinetCard as CabinetCardData, CabinetsContent } from '@/types';
import { cn } from '@/utils/cn';

interface CabinetsSectionProps {
  readonly content?: CabinetsContent;
  readonly onReserve: (cabinetId: string) => void;
  readonly className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const groupVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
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
};

const staticVariants: Variants = { hidden: { opacity: 1 }, visible: { opacity: 1 } };

function CabinetPhoto({ cabinet }: { readonly cabinet: CabinetCardData }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState<boolean>(false);

  // Cached images can finish before React attaches `onLoad`.
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <div className="relative h-56 overflow-hidden bg-surface-sunken sm:h-64">
      <img
        ref={imgRef}
        src={cabinet.image.src}
        srcSet={cabinet.image.srcSet}
        sizes="(min-width: 1024px) 546px, 100vw"
        alt={cabinet.image.alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn(
          'h-full w-full object-cover transition-[opacity,transform] duration-1000 ease-out',
          'group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100',
          loaded ? 'opacity-100' : 'opacity-0',
        )}
      />
      <span className="absolute left-4 top-4 rounded-sm bg-surface-chip px-2 py-1 text-[11px] font-semibold uppercase leading-4 tracking-[0.08em] text-brand-primary backdrop-blur-[4px]">
        {cabinet.badge}
      </span>
      <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-sm bg-brand-primary px-3 py-1 text-[11px] font-semibold uppercase leading-4 tracking-[0.08em] text-white tabular-nums">
        <Users aria-hidden="true" strokeWidth={2.25} className="size-3" />
        {cabinet.capacity}
      </span>
    </div>
  );
}

function CabinetCard({
  cabinet,
  ctaLabel,
  onReserve,
  variants,
  index,
}: {
  readonly cabinet: CabinetCardData;
  readonly ctaLabel: string;
  readonly onReserve: (cabinetId: string) => void;
  readonly variants: Variants;
  readonly index: number;
}) {
  const titleId = `cabinet-${cabinet.id}-title`;
  const revealRef = useRef<HTMLLIElement>(null);
  const inView = useInView(revealRef, { once: true, amount: 0.08, margin: '-40px 0px' });

  return (
    <motion.li
      ref={revealRef}
      custom={index}
      variants={variants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className="h-full"
    >
      <article
        aria-labelledby={titleId}
        className={cn(
          'group flex h-full flex-col overflow-hidden rounded-lg bg-surface-elevated shadow-[0_4px_20px_0_rgba(0,0,0,0.04)]',
          'transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-frame',
          'motion-reduce:transition-none motion-reduce:hover:translate-y-0',
        )}
      >
        <CabinetPhoto cabinet={cabinet} />

        <div className="flex flex-1 flex-col px-6 pb-7 pt-8 sm:px-7">
          <h3 id={titleId} className="text-[28px] leading-9 text-ink-primary">
            {cabinet.title}
          </h3>
          <p className="mt-4 text-[13px] leading-[22px] text-ink-body">{cabinet.description}</p>

          <ul aria-label="Xüsusiyyətlər" className="mt-5 flex flex-wrap gap-1">
            {cabinet.features.map((feature) => (
              <li
                key={feature}
                className="rounded-sm bg-surface-muted px-[5px] py-1 text-[11px] font-medium leading-4 text-[#3D5053]"
              >
                {feature}
              </li>
            ))}
          </ul>

          <div aria-hidden="true" className="min-h-7 flex-1" />

          <button
            type="button"
            onClick={() => onReserve(cabinet.id)}
            aria-label={`${cabinet.title} — ${ctaLabel}`}
            className={cn(
              'inline-flex h-9 w-full items-center justify-center gap-2 rounded-sm bg-brand-primary text-sm font-medium text-white',
              'transition-colors duration-200 hover:bg-brand-primary-hover',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2',
              'active:scale-[0.99]',
            )}
          >
            <MessageSquareText aria-hidden="true" strokeWidth={2} className="size-4" />
            {ctaLabel}
          </button>
        </div>
      </article>
    </motion.li>
  );
}

/** Section 02 — private cabinets grid. */
export function CabinetsSection({ content = CABINETS_CONTENT, onReserve, className }: CabinetsSectionProps) {
  const reduceMotion = useReducedMotion();
  const item = reduceMotion ? staticVariants : itemVariants;
  const headingId = `${content.id}-title`;

  return (
    <section
      id={content.id}
      aria-labelledby={headingId}
      className={cn('scroll-mt-20 bg-surface-card py-20', className)}
    >
      <Container className="lg:px-20">
        <motion.header
          variants={groupVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-[680px]"
        >
          <motion.p
            variants={item}
            className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.12em] text-brand-accent"
          >
            <span className="tabular-nums">{content.index}</span>
            <span aria-hidden="true" className="h-px w-2 bg-current" />
            <span>{content.eyebrow}</span>
          </motion.p>

          <motion.h2
            id={headingId}
            variants={item}
            className="mt-5 text-4xl font-normal leading-[1.2] text-brand-primary sm:text-5xl sm:leading-[56px]"
          >
            {content.title}
          </motion.h2>

          <motion.p variants={item} className="mt-6 text-[15px] leading-[26px] text-ink-body">
            {content.lead}
          </motion.p>
        </motion.header>

        <motion.ul
          variants={groupVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-14 grid gap-7 md:grid-cols-2"
        >
          {content.cabinets.map((cabinet, index) => (
            <CabinetCard
              key={cabinet.id}
              cabinet={cabinet}
              ctaLabel={content.ctaLabel}
              onReserve={onReserve}
              variants={item}
              index={index}
            />
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
