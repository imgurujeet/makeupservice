import { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, ChevronLeft } from 'lucide-react';
import ServiceDrawer from '../ServiceDrawer/ServiceDrawer';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'How We Work', href: '#process' },
  { label: 'Our Promise', href: '#promise' },
  { label: 'Packages', href: '#services' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar({ onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tabTopPct, setTabTopPct] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const hasAutoPoppedRef = useRef(false);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    startPct: 50,
  });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (y > 220 && !hasAutoPoppedRef.current) {
        hasAutoPoppedRef.current = true;
        setDrawerOpen(true);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openServices = () => {
    hasAutoPoppedRef.current = true;
    setDragging(false);
    setDragOffsetX(0);
    setDrawerOpen(true);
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
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a href="#" className="navbar__brand" aria-label="The Bridal Diva Home">
            <span className="navbar__mark" aria-hidden="true" />
            <span className="navbar__wordmark">The Bridal Diva</span>
          </a>

          <nav className="navbar__links" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="navbar__link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="navbar__cta"
              onClick={() => onOpenBooking && onOpenBooking('bridal')}
            >
              <span>Book Your Date</span>
              <ArrowUpRight size={14} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      {/* Clean, Simple, Aligned Right-Edge Slide Tab */}
      <button
        type="button"
        className={`edge-tab ${dragging ? 'edge-tab--dragging' : ''} ${
          drawerOpen ? 'edge-tab--hidden' : ''
        }`}
        style={{
          top: `${tabTopPct}%`,
          '--drag-x': `${dragOffsetX}px`,
        }}
        aria-label="Open all services"
        aria-expanded={drawerOpen}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <ChevronLeft size={16} strokeWidth={2} className="edge-tab__arrow" />
        <span className="edge-tab__label">Services</span>
      </button>

      <ServiceDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onSelectService={onOpenBooking}
      />
    </>
  );
}
