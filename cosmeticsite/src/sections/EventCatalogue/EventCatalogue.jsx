import { useState } from 'react';
import LottieArt from '../../components/LottieArt/LottieArt';
import PlanControl from '../../components/PlanControl/PlanControl';
import { EVENT_GROUPS, EVENT_SERVICES } from '../../data/eventsData';
import { usePlan } from '../../plan/planContext';
import './EventCatalogue.css';

const FILTERS = [{ id: 'all', title: 'Everyone' }, ...EVENT_GROUPS];

export default function EventCatalogue() {
  const { quantities } = usePlan();
  const [filter, setFilter] = useState('all');
  const shown = EVENT_SERVICES.filter((s) => filter === 'all' || s.group === filter);

  return (
    <section id="catalogue" className="section catalogue" aria-labelledby="catalogue-heading">
      <div className="container">
        <div className="catalogue__head">
          <div>
            <h2 id="catalogue-heading" className="display-title catalogue__title">
              Pick who you need
            </h2>
            <p className="catalogue__lead">Add them to your plan and get one quote for the team.</p>
          </div>
          <div className="catalogue__filters" role="group" aria-label="Show">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`catalogue__filter ${filter === item.id ? 'catalogue__filter--on' : ''}`}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        <ul key={filter} className="catalogue__grid">
          {shown.map((service, idx) => (
            <li
              key={service.id}
              className={`performer ${quantities[service.id] ? 'performer--on' : ''}`}
              style={{ '--i': idx }}
            >
              <LottieArt name={service.art} loop className="performer__art" />
              <h3 className="display-title performer__title">{service.title}</h3>
              <p className="performer__text">{service.description}</p>
              <PlanControl service={service} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
