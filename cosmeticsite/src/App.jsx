import { useState } from 'react';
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

export default function App() {
  const [modalServiceId, setModalServiceId] = useState(null);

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
