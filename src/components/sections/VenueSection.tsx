import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { VENUE_CONTENT } from '@/data/content';
import type { VenueContent, VenueGalleryItem } from '@/types';
import { cn } from '@/utils/cn';

interface VenueSectionProps {
  readonly content?: VenueContent;
  readonly className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const groupVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const staticVariants: Variants = { hidden: { opacity: 1 }, visible: { opacity: 1 } };

/**
 * Tile geometry from the SVG: a 3-column grid (362px columns, 16px gutter),
 * first row 384px tall, second row 320px. The `wide` tile spans two columns.
 */
const TILE_LAYOUT: Record<VenueGalleryItem['size'], string> = {
  wide: 'aspect-[4/3] sm:aspect-auto sm:h-[320px] lg:h-[384px]',
  tall: 'aspect-[4/3] sm:aspect-auto sm:h-[320px] lg:h-[384px]',
  standard: 'aspect-[4/3] sm:aspect-auto sm:h-[280px] lg:h-[320px]',
};

const TILE_SIZES: Record<VenueGalleryItem['size'], string> = {
  wide: '(min-width: 1024px) 742px, 100vw',
  tall: '(min-width: 1024px) 363px, (min-width: 640px) 50vw, 100vw',
  standard: '(min-width: 1024px) 363px, (min-width: 640px) 50vw, 100vw',
};

function GalleryTile({ item, variants }: { readonly item: VenueGalleryItem; readonly variants: Variants }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState<boolean>(false);

  // Cached images can finish before React attaches `onLoad`.
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <motion.li variants={variants} className={cn('min-w-0', item.size === 'wide' && 'sm:col-span-2')}>
      <figure
        className={cn(
          'group relative h-full w-full overflow-hidden rounded-lg bg-surface-sunken shadow-frame',
          TILE_LAYOUT[item.size],
        )}
      >
        <img
          ref={imgRef}
          src={item.image.src}
          srcSet={item.image.srcSet}
          sizes={TILE_SIZES[item.size]}
          alt={item.image.alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-1000 ease-out',
            'group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100',
            loaded ? 'opacity-100' : 'opacity-0',
          )}
        />
        {/* SVG scrim: #1C1C17 at 70% (bottom) fading to 0% at mid-height. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-primary/70 via-ink-primary/0 via-50% to-transparent transition-opacity duration-500 group-hover:opacity-90"
        />
        <figcaption className="absolute inset-x-4 bottom-4 text-sm font-medium leading-5 text-surface-base transition-transform duration-500 ease-out group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
          {item.caption}
        </figcaption>
      </figure>
    </motion.li>
  );
}

/** Section 03 — editorial header followed by a bento photo gallery of the grounds. */
export function VenueSection({ content = VENUE_CONTENT, className }: VenueSectionProps) {
  const reduceMotion = useReducedMotion();
  const item = reduceMotion ? staticVariants : itemVariants;
  const headingId = `${content.id}-title`;

  return (
    <section
      id={content.id}
      aria-labelledby={headingId}
      className={cn('bg-surface-base py-20 lg:py-[80px]', className)}
    >
      <Container className="lg:px-20">
        <motion.header
          variants={groupVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="max-w-[640px]"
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
            className="mt-5 max-w-[500px] font-serif text-4xl font-normal leading-[1.15] text-brand-primary sm:text-5xl sm:leading-[56px]"
          >
            {content.title}
          </motion.h2>

          <motion.p variants={item} className="mt-6 text-[13px] leading-[26px] text-ink-body">
            {content.lead}
          </motion.p>
        </motion.header>

        <motion.ul
          variants={groupVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          aria-label={`${content.eyebrow} — qalereya`}
          className="mt-[52px] grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {content.gallery.map((galleryItem) => (
            <GalleryTile key={galleryItem.id} item={galleryItem} variants={item} />
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
