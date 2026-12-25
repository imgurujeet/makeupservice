import BookNow from '../sections/BookNow/BookNow';
import FAQ from '../sections/FAQ/FAQ';
import { FAQ_ITEMS } from '../data/faqData';

export default function ContactPage() {
  return (
    <>
      <BookNow asPage />
      <FAQ items={FAQ_ITEMS} />
    </>
  );
}
