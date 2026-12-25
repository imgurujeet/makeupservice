import { useCallback, useEffect, useMemo, useState } from 'react';
import { findService } from '../data/planOptions';
import { PlanContext } from './planContext';

const STORAGE_KEY = 'bridal-diva-plan';
const MAX_QTY = 50;

function readSavedPlan() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    return Object.fromEntries(
      Object.entries(saved).filter(
        ([id, qty]) => findService(id) && Number.isInteger(qty) && qty > 0 && qty <= MAX_QTY
      )
    );
  } catch {
    return {};
  }
}

export default function PlanProvider({ children }) {
  const [quantities, setQuantities] = useState(readSavedPlan);
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState('pick');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // Private browsing: the plan still works until the tab closes.
    }
  }, [quantities]);

  const setQty = useCallback((id, qty) => {
    setQuantities((prev) => {
      const next = { ...prev };
      if (qty > 0) next[id] = Math.min(MAX_QTY, qty);
      else delete next[id];
      return next;
    });
  }, []);

  /** Adds a whole team without lowering numbers the visitor already chose. */
  const addMany = useCallback((items) => {
    setQuantities((prev) => {
      const next = { ...prev };
      Object.entries(items).forEach(([id, qty]) => {
        next[id] = Math.max(prev[id] || 0, qty);
      });
      return next;
    });
  }, []);

  const openPlan = useCallback((nextStep = 'pick') => {
    setStep(nextStep);
    setIsOpen(true);
  }, []);
  const closePlan = useCallback(() => setIsOpen(false), []);
  const clearPlan = useCallback(() => setQuantities({}), []);

  /** One-tap booking: make sure the service is in the plan, then ask for the date. */
  const bookService = useCallback(
    (id) => {
      addMany({ [id]: findService(id).startQty });
      openPlan('details');
    },
    [addMany, openPlan]
  );

  const value = useMemo(() => {
    const items = Object.entries(quantities).map(([id, qty]) => ({ ...findService(id), qty }));
    return {
      quantities,
      items,
      count: items.length,
      total: items.reduce((sum, item) => sum + (item.startingPrice || 0) * item.qty, 0),
      needsQuote: items.some((item) => !item.startingPrice),
      summary: items
        .map((item) => (item.group === 'makeup' ? item.title : `${item.qty} × ${item.title}`))
        .join(', '),
      isOpen,
      step,
      setStep,
      setQty,
      addMany,
      clearPlan,
      openPlan,
      closePlan,
      bookService,
    };
  }, [quantities, isOpen, step, setQty, addMany, clearPlan, openPlan, closePlan, bookService]);

  return <PlanContext value={value}>{children}</PlanContext>;
}
