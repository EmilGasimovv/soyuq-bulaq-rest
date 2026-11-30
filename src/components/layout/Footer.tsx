import type { MouseEvent, ReactNode } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { BRAND, FOOTER_CONTENT } from '@/data/content';
import type { FooterContent, FooterNavLink, SectionId } from '@/types';
import { cn } from '@/utils/cn';
import { scrollToSection, scrollToTop } from '@/utils/scroll';

interface FooterProps {
  readonly content?: FooterContent;
  readonly className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const columnVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const staticVariants: Variants = { hidden: { opacity: 1 }, visible: { opacity: 1 } };

const FOCUS_RING =
  'rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ' +
  'focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card';

/** SVG: 11px uppercase column titles in body ink. */
function ColumnTitle({ id, children }: { readonly id: string; readonly children: ReactNode }) {
  return (
    <h2 id={id} className="text-[11px] font-medium uppercase leading-4 tracking-[0.12em] text-ink-body">
      {children}
    </h2>
  );
}

function SectionLink({
  link,
  onNavigate,
}: {
  readonly link: FooterNavLink;
  readonly onNavigate: (id: SectionId) => void;
}) {
  return (
    <a
      href={`#${link.id}`}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        onNavigate(link.id);
      }}
      className={cn(
        'group inline-flex items-center text-sm leading-5 text-ink-body transition-colors duration-200 hover:text-brand-primary',
        FOCUS_RING,
      )}
    >
      <span
        aria-hidden="true"
        className="mr-0 h-px w-0 bg-current transition-[width,margin] duration-300 ease-out group-hover:mr-2 group-hover:w-3 motion-reduce:transition-none"
      />
      {link.label}
    </a>
  );
}

/**
 * Site footer (SVG mockup: 1280×454 on #F7F3EB).
 * Desktop: 400px brand column · section links · hours & social, then a
 * full-width legal bar. Collapses to a single column on mobile.
 */
export function Footer({ content = FOOTER_CONTENT, className }: FooterProps) {
  const reduceMotion = useReducedMotion();
  const grid = reduceMotion ? staticVariants : gridVariants;
  const column = reduceMotion ? staticVariants : columnVariants;
  const year = new Date().getFullYear();

  return (
    <footer className={cn('bg-surface-card pb-12 pt-16 lg:pt-20', className)}>
      <Container className="lg:px-20">
        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className={cn(
            'grid grid-cols-1 gap-y-12 sm:grid-cols-2 sm:gap-x-10',
            'lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-x-12',
            'xl:grid-cols-[400px_minmax(0,1fr)_341px] xl:gap-x-[87px]',
          )}
        >
          {/* Brand */}
          <motion.div variants={column} className="sm:col-span-2 lg:col-span-1">
            <a
              href="#"
              onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                event.preventDefault();
                scrollToTop();
              }}
              aria-label={BRAND.homeLabel}
              className={cn(
                'inline-block font-serif text-2xl font-medium leading-none text-brand-primary transition-opacity hover:opacity-80',
                FOCUS_RING,
              )}
            >
              {content.wordmark}
            </a>

            <p className="mt-5 max-w-[400px] text-[15px] leading-[26px] text-ink-body">
              {content.description}
            </p>

            <p className="mt-3.5 inline-flex h-6 items-center gap-1 rounded bg-surface-muted px-4 text-xs leading-none text-ink-slate">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" />
              {content.location}
            </p>
          </motion.div>

          {/* Section links */}
          <motion.nav variants={column} aria-labelledby="footer-nav-title">
            <ColumnTitle id="footer-nav-title">{content.navTitle}</ColumnTitle>
            <ul className="mt-3 space-y-3">
              {content.navLinks.map((link) => (
                <li key={link.id}>
                  <SectionLink link={link} onNavigate={scrollToSection} />
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Hours & social */}
          <motion.section variants={column} aria-labelledby="footer-hours-title">
            <ColumnTitle id="footer-hours-title">{content.hoursTitle}</ColumnTitle>
            <ul className="mt-3 text-sm leading-[26px] text-ink-body">
              {content.hours.map((line) => (
                <li key={line} className="tabular-nums">
                  {line}
                </li>
              ))}
            </ul>

            <p className="mt-[18px] text-[11px] font-medium uppercase leading-4 tracking-[0.12em] text-ink-subtle">
              {content.social.label}
            </p>
            <a
              href={content.social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'mt-1 inline-block text-sm font-medium leading-5 text-brand-accent underline decoration-brand-accent/60 decoration-1 underline-offset-2',
                'transition-colors duration-200 hover:decoration-brand-accent hover:text-brand-primary',
                FOCUS_RING,
              )}
            >
              {content.social.handle}
              <span className="sr-only"> (Instagram, yeni pəncərədə açılır)</span>
            </a>
          </motion.section>
        </motion.div>

        {/* Legal bar — SVG: 1120×65.6, 8px radius, #F1EDE5 @ 40% */}
        <div className="mt-14 flex flex-col items-center gap-3 rounded-lg bg-surface-muted/40 px-4 py-5 text-center text-[13px] leading-5 text-ink-body sm:flex-row sm:justify-between sm:py-[23px] sm:text-left lg:mt-[85px]">
          <p>
            <span className="tabular-nums">© {year}</span> {content.copyrightHolder} {content.rightsNotice}
          </p>

          <ul className="flex items-center gap-7">
            {content.legalLinks.map((link, index) => (
              <li key={link.id} className="flex items-center gap-7">
                {index > 0 && (
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-border-outline" />
                )}
                <a
                  href={link.href}
                  className={cn('transition-colors duration-200 hover:text-brand-primary', FOCUS_RING)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
