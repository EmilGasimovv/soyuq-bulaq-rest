import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { NavLinks } from '@/components/layout/NavLinks';
import { ProfileMenu } from '@/components/layout/ProfileMenu';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { BRAND, NAV_CTA_LABEL, NAV_ITEMS, PROFILE_MENU_ITEMS } from '@/data/content';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrolled } from '@/hooks/useScrolled';
import type { ProfileMenuItem, SectionId } from '@/types';
import { cn } from '@/utils/cn';
import { scrollToSection, scrollToTop } from '@/utils/scroll';

const SECTION_IDS: readonly SectionId[] = NAV_ITEMS.map((item) => item.id);

interface NavbarProps {
  readonly onReserve: () => void;
  readonly onProfileAction?: (item: ProfileMenuItem) => void;
}

export function Navbar({ onReserve, onProfileAction }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [pendingId, setPendingId] = useState<SectionId | null>(null);
  const observedId = useActiveSection(SECTION_IDS);
  const scrolled = useScrolled();
  const drawerId = useId();

  // Show the clicked link as active immediately; scroll-spy takes over once it settles.
  const activeId = pendingId ?? observedId;

  const pendingTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(pendingTimer.current), []);

  const navigate = useCallback((id: SectionId): void => {
    setPendingId(id);
    setMobileOpen(false);
    scrollToSection(id);
    window.clearTimeout(pendingTimer.current);
    pendingTimer.current = window.setTimeout(() => setPendingId(null), 900);
  }, []);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const handleReserve = useCallback((): void => {
    setMobileOpen(false);
    onReserve();
  }, [onReserve]);

  const handleProfileSelect = useCallback(
    (item: ProfileMenuItem): void => onProfileAction?.(item),
    [onProfileAction],
  );

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'sticky top-0 z-header border-b border-border-outline/30 bg-surface-base/90 backdrop-blur-[12px] backdrop-saturate-150',
          'transition-shadow duration-300',
          scrolled ? 'shadow-[0_6px_24px_-12px_rgba(28,28,23,0.18)]' : 'shadow-header',
        )}
      >
        <Container className="flex h-16 items-center lg:h-header">
          <a
            href="#"
            onClick={(event) => {
              event.preventDefault();
              scrollToTop();
            }}
            aria-label={BRAND.homeLabel}
            className="rounded-sm font-serif text-2xl font-medium leading-none tracking-[-0.01em] text-brand-primary transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-4 focus-visible:ring-offset-surface-base"
          >
            {BRAND.name}
          </a>

          <NavLinks
            items={NAV_ITEMS}
            activeId={activeId}
            onNavigate={navigate}
            className="mx-auto hidden lg:block"
          />

          <div className="ml-auto flex items-center gap-2 sm:gap-4 lg:ml-0">
            <Button onClick={handleReserve} className="hidden sm:inline-flex">
              {NAV_CTA_LABEL}
            </Button>
            <ProfileMenu items={PROFILE_MENU_ITEMS} onSelect={handleProfileSelect} />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Menyunu aç"
              aria-expanded={mobileOpen}
              aria-controls={drawerId}
              className="grid h-10 w-10 place-items-center rounded-control text-brand-primary transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </Container>
      </motion.header>

      <MobileMenu
        open={mobileOpen}
        id={drawerId}
        brandName={BRAND.name}
        items={NAV_ITEMS}
        activeId={activeId}
        ctaLabel={NAV_CTA_LABEL}
        onClose={closeMobile}
        onNavigate={navigate}
        onReserve={handleReserve}
      />
    </>
  );
}
