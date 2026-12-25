import { useEffect, useRef, useState } from 'react';
import { LottieLight } from 'lottie-react';

/** Loaded on demand by LottieArt so the Lottie engine never delays first paint. */
export default function LottiePlayer({ data, loop, still, playing, replayKey, frame, fit }) {
  const handle = useRef(null);
  const lastFrame = useRef(0);
  const [ready, setReady] = useState(false);
  const controlled = frame !== undefined;

  // Controlled: travel from the frame on screen to the requested one.
  useEffect(() => {
    if (!ready || !controlled) return;
    if (still) handle.current.seek(frame);
    else if (frame !== lastFrame.current) handle.current.playSegments([lastFrame.current, frame]);
    lastFrame.current = frame;
  }, [ready, controlled, still, frame]);

  useEffect(() => {
    if (!ready || controlled) return;
    if (still) handle.current.seek({ percent: 100 });
    else if (playing) handle.current.play();
    else if (loop) handle.current.pause();
  }, [ready, controlled, still, playing, loop]);

  useEffect(() => {
    if (!ready || controlled || still || !replayKey) return;
    handle.current.seek(0);
    handle.current.play();
  }, [ready, controlled, still, replayKey]);

  return (
    <LottieLight
      src={data}
      lottieRef={handle}
      loop={loop}
      autoplay={false}
      rendererSettings={{ preserveAspectRatio: fit }}
      subscriptions={{ ready: () => setReady(true) }}
      style={{ width: '100%', height: '100%' }}
    />
  );
}
