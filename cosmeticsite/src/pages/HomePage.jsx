import Hero from '../sections/Hero/Hero';
import BrandsBar from '../sections/BrandsBar/BrandsBar';
import WeddingPlanner from '../sections/WeddingPlanner/WeddingPlanner';
import EventsTeaser from '../sections/EventsTeaser/EventsTeaser';
import BridalShowcase from '../sections/BridalShowcase/BridalShowcase';
import OurPromise from '../sections/OurPromise/OurPromise';
import FAQ from '../sections/FAQ/FAQ';
import BookNow from '../sections/BookNow/BookNow';
import { FAQ_ITEMS } from '../data/faqData';

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandsBar />
      <WeddingPlanner />
      <EventsTeaser />
      <BridalShowcase />
      <OurPromise />
      <FAQ items={FAQ_ITEMS} />
      <BookNow />
    </>
  );
}
