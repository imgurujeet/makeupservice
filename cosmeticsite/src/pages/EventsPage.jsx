import EventsHero from '../sections/EventsHero/EventsHero';
import EventCatalogue from '../sections/EventCatalogue/EventCatalogue';
import Lineups from '../sections/Lineups/Lineups';
import FAQ from '../sections/FAQ/FAQ';
import ClosingCta from '../components/ClosingCta/ClosingCta';
import { EVENT_FAQ } from '../data/eventsData';

export default function EventsPage() {
  return (
    <>
      <EventsHero />
      <EventCatalogue />
      <Lineups />
      <FAQ
        items={EVENT_FAQ}
        description="Prices, performers and booking for weddings, birthdays and company events."
      />
      <ClosingCta
        title="Have someone else in mind?"
        text="Tell us the act or staff you want and we will let you know if we can arrange it."
      />
    </>
  );
}
