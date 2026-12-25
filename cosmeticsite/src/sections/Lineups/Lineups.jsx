import LottieArt from '../../components/LottieArt/LottieArt';
import { LINEUPS } from '../../data/eventsData';
import { findService } from '../../data/planOptions';
import { usePlan } from '../../plan/planContext';
import './Lineups.css';

export default function Lineups() {
  const { addMany, openPlan } = usePlan();

  const choose = (lineup) => {
    addMany(lineup.items);
    openPlan('details');
  };

  return (
    <section id="lineups" className="section lineups" aria-labelledby="lineups-heading">
      <div className="container">
        <h2 id="lineups-heading" className="display-title lineups__title">
          Short on time? Start with a ready team.
        </h2>
        <p className="lineups__lead">One tap adds everyone. Change the numbers whenever you like.</p>

        <div className="lineups__list">
          {LINEUPS.map((lineup) => {
            const team = Object.entries(lineup.items).map(([id, qty]) => ({ ...findService(id), qty }));
            return (
              <article key={lineup.id} className="lineup">
                <div className="lineup__text">
                  <h3 className="display-title lineup__title">{lineup.title}</h3>
                  <p>{lineup.description}</p>
                </div>
                <ul className="lineup__team">
                  {team.map((member) => (
                    <li key={member.id}>
                      <LottieArt name={member.art} loop className="lineup__art" />
                      <span>
                        {member.qty} × {member.title}
                      </span>
                    </li>
                  ))}
                </ul>
                <button type="button" className="btn btn--dark" onClick={() => choose(lineup)}>
                  Book this team
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
