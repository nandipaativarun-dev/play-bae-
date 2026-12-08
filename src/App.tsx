import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { BoardGamesSection } from './components/BoardGamesSection';
import { ArtAndOccasionsSection } from './components/ArtAndOccasionsSection';
import { MenuSection } from './components/MenuSection';
import { ReviewsAndGallerySection } from './components/ReviewsAndGallerySection';
import { LocationsAndCtaSection } from './components/LocationsAndCtaSection';
import { MarqueeAndFooter } from './components/MarqueeAndFooter';
import { BookingModal } from './components/BookingModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'reserve' | 'order'>('reserve');
  const [selectedDish, setSelectedDish] = useState<string | null>(null);

  const openBooking = (mode: 'reserve' | 'order' = 'reserve', dishName: string | null = null) => {
    setModalMode(mode);
    setSelectedDish(dishName);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#f5e3cd] text-[#1b1b1b] relative">
        <Preloader onComplete={() => setLoaderDone(true)} />
        <Navbar onOpenBooking={(mode) => openBooking(mode)} />

        <main>
          <HeroSection ready={loaderDone} onOpenBooking={(mode) => openBooking(mode)} />
          <AboutSection />
          <BoardGamesSection />
          <ArtAndOccasionsSection />
          <MenuSection onSelectDish={(dishName) => openBooking('order', dishName)} />
          <ReviewsAndGallerySection />
          <LocationsAndCtaSection onOpenBooking={(mode) => openBooking(mode)} />
        </main>

        <MarqueeAndFooter />
        <FloatingWhatsApp />

        <BookingModal
          open={modalOpen}
          mode={modalMode}
          selectedDish={selectedDish}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
