import MakeupHero from '../sections/MakeupHero/MakeupHero';
import Services from '../sections/Services/Services';
import HowWeWork from '../sections/HowWeWork/HowWeWork';
import OurPromise from '../sections/OurPromise/OurPromise';
import ClosingCta from '../components/ClosingCta/ClosingCta';

export default function MakeupPage() {
  return (
    <>
      <MakeupHero />
      <Services />
      <HowWeWork />
      <OurPromise />
      <ClosingCta
        title="Is your date still open?"
        text="Tell us the day and area. Checking is free and needs no advance."
      />
    </>
  );
}
