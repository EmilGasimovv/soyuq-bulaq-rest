import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { Compass, Info, MapPinned, MessageSquareText } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { CONTACT_CONTENT } from '@/data/content';
import type { ContactContent, ContactDetail, ContactLocation, GeoCoordinates } from '@/types';
import { cn } from '@/utils/cn';

interface ContactSectionProps {
  readonly content?: ContactContent;
  readonly className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE, staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const staticVariants: Variants = { hidden: { opacity: 1 }, visible: { opacity: 1 } };

/** SVG: 536px cards, 8px radius, 48px padding, 0/4/24 shadow at 3%. */
const CARD =
  'flex h-full flex-col rounded-lg p-6 shadow-[0_4px_24px_0_rgba(0,0,0,0.03)] sm:p-10 lg:p-12';

/** Full-width 36px action used at the foot of both cards. */
const ACTION =
  'mt-auto inline-flex h-9 w-full items-center justify-center gap-2 rounded-sm px-4 text-sm font-medium ' +
  'transition-[background-color,transform,box-shadow] duration-200 ease-out active:scale-[0.99] ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2';

const EXTERNAL_LINK = { target: '_blank', rel: 'noopener noreferrer' } as const;

function formatCoordinates({ lat, lng }: GeoCoordinates): string {
  const latLabel = `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? 'N' : 'S'}`;
  const lngLabel = `${Math.abs(lng).toFixed(4)}° ${lng >= 0 ? 'E' : 'W'}`;
  return `${latLabel}, ${lngLabel}`;
}

/** Route by place name so Google Maps opens the actual listing, not a bare coordinate pin. */
function buildRouteHref(placeName: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(placeName)}`;
}

function buildWhatsAppHref(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function Eyebrow({ children, className }: { readonly children: ReactNode; readonly className?: string }) {
  return (
    <p
      className={cn(
        'flex items-center gap-[7px] text-[11px] font-medium uppercase leading-4 tracking-[0.12em]',
        className,
      )}
    >
      {children}
    </p>
  );
}

function DetailRow({ detail, variants }: { readonly detail: ContactDetail; readonly variants: Variants }) {
  const Icon = detail.icon;
  const isExternal = detail.href?.startsWith('http') ?? false;
  const valueClass = cn(
    'mt-1 block text-[13px] leading-5',
    detail.tone === 'accent' ? 'font-medium text-brand-accent' : 'text-ink-body',
  );

  return (
    <motion.li variants={variants} className="flex gap-4">
      <Icon aria-hidden="true" strokeWidth={1.75} className="mt-px h-5 w-5 shrink-0 text-brand-primary" />
      <div className="min-w-0">
        <p className="text-[15px] font-semibold leading-5 text-ink-primary">{detail.label}</p>
        {detail.href ? (
          <a
            href={detail.href}
            {...(isExternal ? EXTERNAL_LINK : {})}
            className={cn(
              valueClass,
              'w-fit rounded-sm underline-offset-4 transition-colors hover:text-brand-primary hover:underline',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary',
            )}
          >
            {detail.value}
          </a>
        ) : (
          <p className={valueClass}>{detail.value}</p>
        )}
      </div>
    </motion.li>
  );
}

function MapPreview({ location }: { readonly location: ContactLocation }) {
  const [loaded, setLoaded] = useState<boolean>(false);

  return (
    <div className="relative mt-5 h-[260px] overflow-hidden rounded bg-surface-sunken shadow-[inset_0_2px_4px_0_rgba(0,0,0,0.05)] sm:h-[288px]">
      {/* Placeholder shown until the embed has painted. */}
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-0 grid place-items-center transition-opacity duration-500',
          loaded ? 'pointer-events-none opacity-0' : 'opacity-100',
        )}
      >
        <MapPinned strokeWidth={1.5} className="h-8 w-8 animate-pulse text-brand-primary/40 motion-reduce:animate-none" />
      </div>

      <iframe
        src={location.mapEmbedUrl}
        title={location.mapTitle}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        onLoad={() => setLoaded(true)}
        className={cn(
          'absolute inset-0 h-full w-full border-0 transition-opacity duration-700 ease-out motion-reduce:transition-none',
          loaded ? 'opacity-100' : 'opacity-0',
        )}
      />
    </div>
  );
}

/**
 * Section 05 — two equal-height cards (SVG: 536px each, 48px gutter): a cream
 * contact card with the WhatsApp CTA, and a white location card with a map
 * preview, directions note and Google Maps route link.
 */
export function ContactSection({ content = CONTACT_CONTENT, className }: ContactSectionProps) {
  const reduceMotion = useReducedMotion();
  const card = reduceMotion ? staticVariants : cardVariants;
  const item = reduceMotion ? staticVariants : itemVariants;
  const headingId = `${content.id}-title`;
  const { location } = content;

  return (
    <section
      id={content.id}
      aria-labelledby={headingId}
      className={cn('bg-surface-base py-20 lg:py-[80px]', className)}
    >
      <Container className="lg:px-20">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-12">
          <motion.article
            variants={card}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className={cn(CARD, 'bg-surface-card')}
          >
            <motion.div variants={item}>
              <Eyebrow className="text-brand-accent">
                <span className="tabular-nums">{content.index}</span>
                <span aria-hidden="true" className="h-[1.5px] w-[1.5px] bg-current" />
                <span>{content.eyebrow}</span>
              </Eyebrow>
            </motion.div>

            <motion.h2
              id={headingId}
              variants={item}
              className="mt-5 font-serif text-4xl font-normal leading-[1.15] text-brand-primary sm:text-5xl sm:leading-[56px]"
            >
              {content.title}
            </motion.h2>

            <motion.p variants={item} className="mt-6 text-[15px] leading-[26px] text-ink-body">
              {content.lead}
            </motion.p>

            <motion.ul variants={card} className="mb-10 mt-8 space-y-6 sm:space-y-7">
              {content.details.map((detail) => (
                <DetailRow key={detail.id} detail={detail} variants={item} />
              ))}
            </motion.ul>

            <motion.a
              variants={item}
              href={buildWhatsAppHref(content.whatsapp.number, content.whatsapp.message)}
              {...EXTERNAL_LINK}
              className={cn(
                ACTION,
                'bg-brand-primary text-white hover:-translate-y-px hover:bg-brand-primary-hover hover:shadow-cta focus-visible:ring-offset-surface-card',
              )}
            >
              <MessageSquareText aria-hidden="true" strokeWidth={1.75} className="h-5 w-5" />
              {content.whatsapp.label}
            </motion.a>
          </motion.article>

          <motion.article
            variants={card}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            aria-labelledby={`${content.id}-location`}
            className={cn(CARD, 'bg-surface-elevated')}
          >
            <motion.div variants={item} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <Eyebrow className="gap-1 text-brand-primary">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-brand-accent" />
                <span id={`${content.id}-location`}>{location.eyebrow}</span>
              </Eyebrow>
              <p className="text-[13px] font-medium tabular-nums text-ink-muted">
                {formatCoordinates(location.coordinates)}
              </p>
            </motion.div>

            <motion.div variants={item}>
              <MapPreview location={location} />
            </motion.div>

            <motion.aside
              variants={item}
              className="mb-10 mt-4 flex gap-2 rounded bg-surface-card px-4 py-[18px]"
            >
              <Info aria-hidden="true" strokeWidth={1.75} className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
              <div>
                <p className="text-[15px] font-medium leading-5 text-ink-primary">{location.directions.title}</p>
                <p className="mt-2 text-[13px] leading-[22px] text-ink-body">{location.directions.text}</p>
              </div>
            </motion.aside>

            <motion.a
              variants={item}
              href={buildRouteHref(location.placeName)}
              {...EXTERNAL_LINK}
              className={cn(ACTION, 'bg-surface-muted text-ink-primary hover:bg-surface-muted-hover')}
            >
              <Compass aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
              {location.routeCtaLabel}
            </motion.a>
          </motion.article>
        </div>
      </Container>
    </section>
  );
}
