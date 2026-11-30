import { useCallback, useState } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ReserveModal } from '@/components/modals/ReserveModal';
import { AboutSection } from '@/components/sections/AboutSection';
import { CabinetsSection } from '@/components/sections/CabinetsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { HeroSlider } from '@/components/sections/HeroSlider';
import { MenuSection } from '@/components/sections/MenuSection';
import { VenueSection } from '@/components/sections/VenueSection';

export default function App() {
  const [reserveOpen, setReserveOpen] = useState<boolean>(false);
  const openReserve = useCallback(() => setReserveOpen(true), []);
  const closeReserve = useCallback(() => setReserveOpen(false), []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-modal focus:rounded-control focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Əsas məzmuna keç
      </a>

      <Navbar onReserve={openReserve} />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSlider />
        <AboutSection />
        <CabinetsSection onReserve={openReserve} />
        <VenueSection />
        <MenuSection />
        <ContactSection />
        {/* Further sections mount here as their designs arrive. */}
      </main>

      <Footer />

      <ReserveModal open={reserveOpen} onClose={closeReserve} />
    </>
  );
}
