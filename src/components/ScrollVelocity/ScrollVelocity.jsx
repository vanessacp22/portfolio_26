import { useRef, useEffect } from 'react';
import './ScrollVelocity.css';

/* ────────────────────────────────────────────────────────────
 * ScrollVelocity — ambient environmental typography.
 *
 * Soft, editorial, ultra-low-opacity words drifting horizontally
 * in the negative space to the RIGHT of the browser window and
 * BEHIND the floating phone. This is atmosphere, not content — it
 * should add depth without ever demanding attention.
 *
 * Each row drifts at a constant, extremely slow velocity (px/sec).
 * Scrolling the page nudges that velocity by a tiny, hard-capped,
 * heavily-damped amount — a restrained nod to React Bits'
 * <ScrollVelocity/> without pulling in Framer Motion, and far too
 * gentle to read as parallax. Honors prefers-reduced-motion.
 * ──────────────────────────────────────────────────────────── */

function ScrollVelocityRow({ words, baseVelocity, direction }) {
  const trackRef = useRef(null);
  const copyRef = useRef(null);
  const offsetRef = useRef(0);
  const rafRef = useRef(null);
  const lastRef = useRef(null);
  const boostRef = useRef(0); // transient, decaying scroll contribution
  const reducedRef = useRef(false);

  // Detect reduced-motion once
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedRef.current = mq.matches;
    const onChange = (e) => {
      reducedRef.current = e.matches;
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Scroll-velocity coupling — scrolling the page gives the row a slow,
  // smooth glide on top of the idle drift. Hard-capped + eased so it
  // never spikes or reads as aggressive parallax.
  useEffect(() => {
    if (reducedRef.current) return;
    let lastY = window.scrollY;
    let lastT = performance.now();
    const onScroll = () => {
      const now = performance.now();
      const dt = Math.max((now - lastT) / 1000, 1 / 240);
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      lastT = now;
      // Normalised scroll speed in [-1, 1] -> bounded additive velocity.
      const v = Math.max(-1, Math.min(1, (dy / dt) * 0.0014));
      boostRef.current = v * 38; // up to +/-38 px/sec while scrolling
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Continuous drift loop. This runs even under prefers-reduced-motion:
  // it's a decorative, aria-hidden background layer, and the motion is a
  // slow linear drift rather than parallax/flashing. Reduced-motion users
  // still get the gentle drift but no scroll-reactive boost (see above).
  useEffect(() => {
    const step = (now) => {
      if (lastRef.current == null) lastRef.current = now;
      // Cap dt so a backgrounded tab can't produce a jump on return
      const dt = Math.min((now - lastRef.current) / 1000, 0.05);
      lastRef.current = now;

      // Ease the scroll glide back toward zero every frame
      boostRef.current *= 0.94;

      const copyW = copyRef.current ? copyRef.current.offsetWidth : 0;
      if (copyW > 0 && trackRef.current) {
        const speed = baseVelocity + boostRef.current;
        offsetRef.current -= direction * speed * dt;

        // Seamless wrap within a single copy's width
        if (offsetRef.current <= -copyW) offsetRef.current += copyW;
        if (offsetRef.current > 0) offsetRef.current -= copyW;

        trackRef.current.style.transform = `translate3d(${offsetRef.current}px,0,0)`;
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [baseVelocity, direction]);

  // One copy = the row's words, each followed by an editorial dot
  // separator. Two copies side by side guarantee a seamless wrap.
  const renderCopy = (ref) => (
    <span className="scroll-velocity__copy" ref={ref}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="scroll-velocity__word">
          {w}
          <span className="scroll-velocity__sep" aria-hidden="true">
            ·
          </span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="scroll-velocity__row">
      <div ref={trackRef} className="scroll-velocity__track">
        {renderCopy(copyRef)}
        {renderCopy(null)}
      </div>
    </div>
  );
}

function ScrollVelocity({
  rows = [],
  velocity = 10,
  tabletMaxRows = 2, // rows at this index and beyond are hidden on tablet
  dimmed = false, // fade out entirely (e.g. in focus mode)
}) {
  return (
    <div
      className={`scroll-velocity${dimmed ? ' scroll-velocity--dimmed' : ''}`}
      aria-hidden="true"
    >
      {rows.map((words, i) => (
        <div
          key={i}
          className={
            i >= tabletMaxRows
              ? 'scroll-velocity__lane scroll-velocity__lane--tablet-hide'
              : 'scroll-velocity__lane'
          }
        >
          <ScrollVelocityRow
            words={words}
            baseVelocity={velocity}
            direction={i % 2 === 0 ? 1 : -1}
          />
        </div>
      ))}
    </div>
  );
}

export default ScrollVelocity;
