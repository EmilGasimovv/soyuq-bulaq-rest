import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, type Variants } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { ABOUT_CONTENT } from '@/data/content';
import type { AboutContent, AboutHighlight, ResponsiveImage } from '@/types';
import { cn } from '@/utils/cn';

interface AboutSectionProps {
  readonly content?: AboutContent;
  readonly className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** Stagger children as the section scrolls into view. */
const groupVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const staticVariants: Variants = { hidden: { opacity: 1 }, visible: { opacity: 1 } };

const photoVariants: Variants = {
  hidden: { opacity: 0, x: -52, y: 28 },
  visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.9, ease: EASE } },
};

function AboutImage({ image, caption }: { readonly image: ResponsiveImage; readonly caption: string }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState<boolean>(false);
  const revealRef = useRef<HTMLDivElement>(null);
  const inView = useInView(revealRef, { once: true, amount: 0.08, margin: '-40px 0px' });

  // Cached images can finish before React attaches `onLoad`.
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <figure className="group relative aspect-[438/320] overflow-hidden rounded-lg bg-surface-muted shadow-frame">
      <motion.div
        ref={revealRef}
        variants={photoVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <img
          ref={imgRef}
          src={image.src}
          srcSet={image.srcSet}
          sizes="(min-width: 1024px) 438px, 100vw"
          alt={image.alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={cn(
            'h-full w-full object-cover transition-[opacity,transform] duration-1000 ease-out',
            'group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100',
            loaded ? 'opacity-100' : 'opacity-0',
          )}
        />
      </motion.div>
      <figcaption className="absolute bottom-2 left-4 rounded-sm bg-surface-chip px-4 py-1 text-[11px] font-semibold uppercase leading-4 tracking-[0.08em] text-brand-primary backdrop-blur-[4px]">
        {caption}
      </figcaption>
    </figure>
  );
}

function HighlightCard({ highlight, variants }: { readonly highlight: AboutHighlight; readonly variants: Variants }) {
  const Icon = highlight.icon;
  return (
    <motion.li
      variants={variants}
      className={cn(
        'group flex items-start justify-between gap-6 rounded-lg bg-surface-card p-6 sm:px-[17px] sm:py-[22px]',
        'transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-frame',
        'motion-reduce:transition-none motion-reduce:hover:translate-y-0',
      )}
    >
      <div className="min-w-0">
        <h3 className="text-xl leading-7 text-ink-primary sm:text-[21px]">{highlight.title}</h3>
        <p className="mt-2 text-[13px] leading-[22px] text-ink-body">{highlight.description}</p>
      </div>
      <Icon
        aria-hidden="true"
        strokeWidth={1.75}
        className="mt-1 size-5 shrink-0 text-brand-primary transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
      />
    </motion.li>
  );
}

/** Section 01 — editorial story block with photo and highlight cards. */
export function AboutSection({ content = ABOUT_CONTENT, className }: AboutSectionProps) {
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
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_438px] lg:gap-[60px]">
          {/* Editorial copy */}
          <motion.div
            variants={groupVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:pt-[100px]"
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
              className="mt-8 max-w-[620px] text-4xl font-normal leading-[1.2] text-brand-primary sm:text-5xl sm:leading-[60px]"
            >
              {content.title}
            </motion.h2>

            <motion.p
              variants={item}
              className="mt-8 max-w-[620px] text-[17px] leading-[29px] text-ink-body sm:text-lg"
            >
              {content.lead}
            </motion.p>

            <motion.p variants={item} className="mt-8 max-w-[620px] text-[15px] leading-6 text-ink-body">
              <strong className="font-semibold text-ink-primary">{content.philosophy.label}</strong>{' '}
              {content.philosophy.text}
            </motion.p>

            <motion.ul
              variants={item}
              aria-label="Əsas üstünlüklər"
              className="mt-12 flex flex-wrap items-center gap-x-12 gap-y-4"
            >
              {content.features.map(({ id, label, icon: Icon }) => (
                <li key={id} className="flex items-center gap-2.5 text-sm font-medium text-brand-primary">
                  <Icon aria-hidden="true" strokeWidth={2} className="size-5 text-brand-accent" />
                  {label}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Photo + highlight stack */}
          <motion.div
            variants={groupVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="flex flex-col gap-4"
          >
            <motion.div variants={item}>
              <AboutImage image={content.image} caption={content.imageCaption} />
            </motion.div>

            <ul className="flex flex-col gap-1">
              {content.highlights.map((highlight) => (
                <HighlightCard key={highlight.id} highlight={highlight} variants={item} />
              ))}
            </ul>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
