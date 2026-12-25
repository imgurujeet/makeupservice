import LottieArt from '../../components/LottieArt/LottieArt';
import { usePlan } from '../../plan/planContext';
import './EventsHero.css';

const CAST = ['diya', 'joker', 'monkey', 'magician', 'dhol'];

/** Stage curtains part on load to reveal the cast. */
export default function EventsHero() {
  const { openPlan } = usePlan();

  return (
    <section className="stage" aria-labelledby="stage-heading">
      <div className="stage__beams" aria-hidden="true" />

      <div className="container stage__copy">
        <h1 id="stage-heading" className="display-title stage__title">
          The people who make your event unforgettable.
        </h1>
        <p className="stage__lead">
          Welcome girls, receptionists, monkey man, jokers, dhol and more, for weddings and parties
          across Patna.
        </p>
        <div className="stage__actions" data-hides-bar>
          <a href="#catalogue" className="btn btn--gold">
            Choose your team
          </a>
          <button type="button" className="btn btn--ghost-light" onClick={() => openPlan()}>
            Open my plan
          </button>
        </div>
      </div>

      <div className="stage__cast" aria-hidden="true">
        {CAST.map((name, idx) => (
          <div key={name} className="stage__performer" style={{ '--i': Math.abs(idx - 2) }}>
            <LottieArt name={name} loop />
          </div>
        ))}
      </div>

      <div className="stage__curtain stage__curtain--left" aria-hidden="true" />
      <div className="stage__curtain stage__curtain--right" aria-hidden="true" />
    </section>
  );
}
