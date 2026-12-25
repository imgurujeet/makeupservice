import { createContext, use } from 'react';

export const PlanContext = createContext(null);

/** The visitor's event plan, plus the drawer that shows it. */
export const usePlan = () => use(PlanContext);
