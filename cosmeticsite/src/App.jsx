import { useEffect, useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton';
import BookingModal from './components/BookingModal/BookingModal';
import Hero from './sections/Hero/Hero';
import BrandsBar from './sections/BrandsBar/BrandsBar';
import BridalShowcase from './sections/BridalShowcase/BridalShowcase';
import HowWeWork from './sections/HowWeWork/HowWeWork';
import OurPromise from './sections/OurPromise/OurPromise';
import Services from './sections/Services/Services';
import FAQ from './sections/FAQ/FAQ';
import BookNow from './sections/BookNow/BookNow';

const ACTIVE_TAB_TITLES = [
  'The Bridal Diva — Bridal Artistry, Patna',
  'The Bridal Diva · Calm Bridal Luxury',
  'The Bridal Diva · Timeless Skin & Glow',
  'The Bridal Diva · Bridal & Wedding Crew',
];

const AWAY_TAB_TITLES = [
  'The Bridal Diva — Where Brides Glow',
  'The Bridal Diva · Crafted for Patna Weddings',
];

export default function App() {
  const [modalServiceId, setModalServiceId] = useState(null);

  useEffect(() => {
    let idx = 0;

    const applyTitle = () => {
      const list = document.hidden ? AWAY_TAB_TITLES : ACTIVE_TAB_TITLES;
      document.title = list[idx % list.length];
    };

    const handleVisibility = () => {
      idx = 0;
      applyTitle();
    };

    applyTitle();
    const timer = window.setInterval(() => {
      idx += 1;
      applyTitle();
    }, 3600);

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const openBooking = (serviceId = 'bridal') => {
    setModalServiceId(serviceId);
  };

  return (
    <>
      <a href="#main-content" className="sr-only">
        Skip to main content
      </a>
      <Navbar onOpenBooking={openBooking} />
      <main id="main-content">
        <Hero onOpenBooking={openBooking} />
        <BrandsBar onOpenBooking={openBooking} />
        <BridalShowcase onOpenBooking={openBooking} />
        <HowWeWork />
        <OurPromise />
        <Services onSelectService={openBooking} />
        <FAQ />
        <BookNow />
      </main>
      <Footer />
      <WhatsAppButton />
      <BookingModal
        serviceId={modalServiceId}
        onChangeService={setModalServiceId}
        onClose={() => setModalServiceId(null)}
      />
    </>
  );
}
