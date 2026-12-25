import { useEffect, useRef, useState } from 'react';
import './LottieArt.css';

const FILES = import.meta.glob('../../assets/lottie/*.json', { import: 'default' });

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Decorative Lottie animation. Size it with `className`.
 *
 * - Plays once when scrolled into view, or continuously with `loop`.
 * - `replayKey`: change it to play again (hover, tab change).
 * - `frame`: drive the playhead yourself; it animates to each new frame.
 * - Reduced motion shows a still drawing; `ambient` overlays are skipped.
 */
export default function LottieArt({
  name,
  className = '',
  loop = false,
  ambient = false,
  replayKey = 0,
  frame,
  fit = 'xMidYMid meet',
}) {
  const hostRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(null);
  const [still] = useState(prefersReducedMotion);
  const skip = still && ambient;

  useEffect(() => {
    if (skip) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.25,
    });
    observer.observe(hostRef.current);
    return () => observer.disconnect();
  }, [skip]);

  useEffect(() => {
    if (!visible || loaded) return undefined;
    let cancelled = false;
    Promise.all([import('./LottiePlayer'), FILES[`../../assets/lottie/${name}.json`]()])
      .then(([player, data]) => {
        if (!cancelled) setLoaded({ Player: player.default, data });
      })
      .catch(() => {
        // Decoration only: the page reads the same without it.
      });
    return () => {
      cancelled = true;
    };
  }, [visible, loaded, name]);

  return (
    <span ref={hostRef} className={`lottie-art ${className}`} aria-hidden="true">
      {loaded && (
        <loaded.Player
          data={loaded.data}
          loop={loop}
          still={still}
          playing={visible}
          replayKey={replayKey}
          frame={frame}
          fit={fit}
        />
      )}
    </span>
  );
}
