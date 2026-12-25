import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { PAGES } from '../../data/pages';

const HOME_TITLES = [
  'The Bridal Diva — Bridal Artistry, Patna',
  'The Bridal Diva · Bridal Makeup & Event Crew',
  'The Bridal Diva · Timeless Skin & Glow',
];
const AWAY_TITLES = [
  'The Bridal Diva — Where Brides Glow',
  'The Bridal Diva · Crafted for Patna Weddings',
];

/** Scroll position and tab title for each page. */
export default function PageManager({ page: pathname }) {
  const { hash, key } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);

  useEffect(() => {
    const page = PAGES.find((item) => item.path === pathname);
    const titles = pathname === '/' ? HOME_TITLES : [page?.title || 'Page not found — The Bridal Diva'];
    let idx = 0;

    const applyTitle = () => {
      const list = document.hidden ? AWAY_TITLES : titles;
      document.title = list[idx % list.length];
    };
    const handleVisibility = () => {
      idx = 0;
      applyTitle();
    };

    applyTitle();
    const timer = window.setInterval(() => {
      idx += 1;
      applyTitle();
    }, 3600);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [pathname]);

  return null;
}
