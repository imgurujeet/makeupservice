import { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router';
import { ChevronLeft, Menu } from 'lucide-react';
import { PAGES } from '../../data/pages';
import { usePlan } from '../../plan/planContext';
import './Navbar.css';

export default function Navbar({ solid }) {
  const { openPlan, isOpen, count } = usePlan();
  const [scrolled, setScrolled] = useState(false);
  const [tabTopPct, setTabTopPct] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    startPct: 50,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openServices = () => {
    setDragging(false);
    setDragOffsetX(0);
    openPlan();
  };

  const handlePointerDown = (e) => {
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      startPct: tabTopPct,
    };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;

    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      dragRef.current.moved = true;
    }

    const deltaPct = (dy / window.innerHeight) * 100;
    setTabTopPct(Math.min(82, Math.max(18, dragRef.current.startPct + deltaPct)));
    setDragOffsetX(dx < 0 ? Math.max(-32, dx) : 0);
  };

  const handlePointerUp = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const wasTap = !dragRef.current.moved;
    dragRef.current.active = false;
    setDragging(false);
    setDragOffsetX(0);

    if (wasTap || dx <= -20) {
      openServices();
    }
  };

  return (
    <>
      <header className={`navbar ${scrolled || solid ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <Link to="/" className="navbar__brand" aria-label="The Bridal Diva Home">
            <span className="navbar__mark" aria-hidden="true" />
            <span className="navbar__wordmark">The Bridal Diva</span>
          </Link>

          <nav className="navbar__links" aria-label="Primary Navigation">
            {PAGES.map((page) => (
              <NavLink key={page.path} to={page.path} end className="navbar__link">
                {page.label}
              </NavLink>
            ))}
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="navbar__cta"
              onClick={openServices}
            >
              <span>My plan</span>
              {count > 0 && (
                <span key={count} className="navbar__count">
                  {count}
                </span>
              )}
            </button>
            <button
              type="button"
              className="navbar__menu"
              aria-label="Open menu and plan"
              aria-expanded={isOpen}
              onClick={openServices}
            >
              <Menu size={22} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      {/* Clean, Simple, Aligned Right-Edge Slide Tab */}
      <button
        type="button"
        className={`edge-tab ${dragging ? 'edge-tab--dragging' : ''} ${
          isOpen ? 'edge-tab--hidden' : ''
        }`}
        style={{
          top: `${tabTopPct}%`,
          '--drag-x': `${dragOffsetX}px`,
        }}
        aria-label="Open my plan"
        aria-expanded={isOpen}
        onClick={(e) => {
          // Keyboard presses only; pointers are handled below
          if (e.detail === 0) openServices();
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <ChevronLeft size={16} strokeWidth={2} className="edge-tab__arrow" />
        <span className="edge-tab__label">Plan event</span>
      </button>
    </>
  );
}
