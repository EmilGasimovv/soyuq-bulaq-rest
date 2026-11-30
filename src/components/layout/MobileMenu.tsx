import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import type { NavItem, SectionId } from '@/types';
import { cn } from '@/utils/cn';

interface MobileMenuProps {
  readonly open: boolean;
  readonly id: string;
  readonly brandName: string;
  readonly items: readonly NavItem[];
  readonly activeId: SectionId | null;
  readonly ctaLabel: string;
  readonly onClose: () => void;
  readonly onNavigate: (id: SectionId) => void;
  readonly onReserve: () => void;
}

const panel: Variants = {
  hidden: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
  visible: {
    opacity: 1,
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1], when: 'beforeChildren', staggerChildren: 0.05 },
  },
  exit: {
    opacity: 0,
    clipPath: 'inset(0 0 100% 0)',
    transition: { duration: 0.3, ease: [0.4, 0, 1, 1] },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
};

export function MobileMenu({
  open,
  id,
  brandName,
  items,
  activeId,
  ctaLabel,
  onClose,
  onNavigate,
  onReserve,
}: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useLockBodyScroll(open);
  useFocusTrap(panelRef, { active: open, onEscape: onClose });

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          id={id}
          role="dialog"
          aria-modal="true"
          aria-label="Menyu"
          variants={panel}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-drawer flex flex-col bg-surface-base"
        >
          <div className="flex h-16 items-center justify-between border-b border-border-outline/30 px-4 sm:px-6">
            <span className="font-serif text-2xl font-medium text-brand-primary">{brandName}</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Menyunu bağla"
              className="grid h-10 w-10 place-items-center rounded-control text-brand-primary transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobil naviqasiya" className="flex-1 overflow-y-auto px-4 pt-6 sm:px-6">
            <ul className="flex flex-col">
              {items.map((navItem, index) => {
                const isActive = navItem.id === activeId;
                return (
                  <motion.li key={navItem.id} variants={item}>
                    <a
                      href={navItem.href}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate(navItem.id);
                      }}
                      className={cn(
                        'flex items-baseline gap-4 border-b border-border-outline/25 py-5 font-serif text-[32px] leading-none text-ink-primary transition-colors',
                        'hover:text-brand-primary focus-visible:text-brand-primary focus-visible:outline-none',
                        isActive && 'text-brand-primary',
                      )}
                    >
                      <span className="font-sans text-xs tabular-nums text-ink-muted">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {navItem.label}
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <motion.div variants={item} className="border-t border-border-outline/30 p-4 sm:p-6">
            <Button size="lg" className="w-full" onClick={onReserve}>
              {ctaLabel}
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
