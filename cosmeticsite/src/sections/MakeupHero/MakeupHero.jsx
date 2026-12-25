import LottieArt from '../../components/LottieArt/LottieArt';
import { usePlan } from '../../plan/planContext';
import './MakeupHero.css';

export default function MakeupHero() {
  const { bookService } = usePlan();

  return (
    <section className="makeup-hero" aria-labelledby="makeup-heading">
      <LottieArt name="petals" loop ambient className="makeup-hero__petals" fit="xMidYMid slice" />
      <div className="container makeup-hero__grid">
        <div className="makeup-hero__copy">
          <h1 id="makeup-heading" className="display-title makeup-hero__title">
            Makeup that still looks like you.
          </h1>
          <p className="makeup-hero__lead">
            Bridal, Haldi, Sangeet and family makeup, done at your home or venue in Patna. Bridal
            starts at ₹24,999 with hair, lashes and draping included.
          </p>
          <div className="makeup-hero__actions" data-hides-bar>
            <button type="button" className="btn btn--gold" onClick={() => bookService('bridal')}>
              Check my date
            </button>
            <a href="#services" className="btn btn--ghost-light">
              See prices
            </a>
          </div>
        </div>
        <div className="makeup-hero__photos">
          <img
            src="/images/soft-layering.jpg"
            alt="Bride with soft shimmer eyes and emerald and gold jewellery"
          />
          <img src="/images/haldi-ceremony.jpg" alt="Smiling bride during her Haldi ceremony" />
        </div>
      </div>
    </section>
  );
}
