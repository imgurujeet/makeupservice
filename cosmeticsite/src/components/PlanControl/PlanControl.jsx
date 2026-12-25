import { Check, Minus, Plus } from 'lucide-react';
import { usePlan } from '../../plan/planContext';
import './PlanControl.css';

/** "Add" button that becomes a quantity stepper (or an "Added" toggle for makeup). */
export default function PlanControl({ service }) {
  const { quantities, setQty } = usePlan();
  const qty = quantities[service.id] || 0;
  const { id, title } = service;

  if (service.group === 'makeup') {
    return (
      <button
        type="button"
        className={`plan-control ${qty ? 'plan-control--on' : ''}`}
        aria-pressed={qty > 0}
        aria-label={`${title} in my plan`}
        onClick={() => setQty(id, qty ? 0 : 1)}
      >
        {qty ? <Check size={16} strokeWidth={2.5} /> : <Plus size={16} strokeWidth={2.25} />}
        <span>{qty ? 'Added' : 'Add'}</span>
      </button>
    );
  }

  // One element in both states, so keyboard focus survives adding.
  return (
    <div className={`plan-control ${qty ? 'plan-control--on' : ''}`} role="group" aria-label={title}>
      {qty > 0 && (
        <>
          <button
            type="button"
            className="plan-control__step"
            aria-label={`Fewer ${title}`}
            onClick={() => setQty(id, qty - 1)}
          >
            <Minus size={16} strokeWidth={2.5} />
          </button>
          <span key={qty} className="plan-control__qty" aria-live="polite">
            {qty}
          </span>
        </>
      )}
      <button
        key="add"
        type="button"
        className={qty ? 'plan-control__step' : 'plan-control__add'}
        aria-label={qty ? `More ${title}` : `Add ${title}`}
        onClick={() => setQty(id, qty ? qty + 1 : service.startQty)}
      >
        <Plus size={16} strokeWidth={2.25} />
        {!qty && <span>Add</span>}
      </button>
    </div>
  );
}
