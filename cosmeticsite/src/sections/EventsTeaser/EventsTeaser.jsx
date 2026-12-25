import { Link } from 'react-router';
import LottieArt from '../../components/LottieArt/LottieArt';
import { EVENT_SERVICES } from '../../data/eventsData';
import './EventsTeaser.css';

/** Home page parade that leads to the events page. */
export default function EventsTeaser() {
  return (
    <section className="parade" aria-labelledby="parade-heading">
      <div className="container parade__head">
        <h2 id="parade-heading" className="display-title parade__title">
          Now bring the event to life.
        </h2>
        <p className="parade__lead">
          Welcome girls at the gate, a monkey man in the baraat, a joker for the children. Add them
          to the same plan as your makeup.
        </p>
        <Link to="/events" className="btn btn--gold">
          See staff &amp; entertainers
        </Link>
      </div>

      <div className="parade__window" aria-hidden="true">
        <div className="parade__track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="parade__line">
              {EVENT_SERVICES.map((service) => (
                <li key={service.id}>
                  <LottieArt name={service.art} loop className="parade__art" />
                  <span>{service.title}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
