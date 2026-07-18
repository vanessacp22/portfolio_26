import { useRef, useState, useEffect, useCallback } from 'react';

function BrowserMockup({ children, focus = false, onToggleFocus }) {
  const wrapRef   = useRef(null);
  const targetRef = useRef({ x: 0.5, y: 0.5 });
  const currentRef= useRef({ x: 0.5, y: 0.5 });
  const loopRef   = useRef(null);
  const reducedRef= useRef(false);
  const focusRef  = useRef(focus);

  const [url,     setUrl]     = useState('vanessa.dev');
  const [dotHover,setDotHover]= useState(false);

  // Detect reduced-motion once
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedRef.current = mq.matches;
    const onChange = (e) => { reducedRef.current = e.matches; };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Lerp animation loop — runs only while hovered
  const startLoop = useCallback(() => {
    const tick = () => {
      if (!wrapRef.current) return;
      const c = currentRef.current;
      const t = targetRef.current;

      // Smooth lerp — factor 0.07 = gentle inertia
      c.x += (t.x - c.x) * 0.07;
      c.y += (t.y - c.y) * 0.07;

      const el   = wrapRef.current;
      const tiltX = (c.y - 0.5) * -5;   // -2.5 → 2.5 deg
      const tiltY = (c.x - 0.5) *  5;

      const sx = (c.x - 0.5) * 24;
      const sy = (c.y - 0.5) * 12;

      el.style.transform  = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      el.style.boxShadow  = `${sx}px ${sy + 28}px 72px rgba(0,0,0,0.55), 0 8px 24px rgba(0,0,0,0.3)`;
      el.style.setProperty('--glow-x', `${c.x * 100}%`);
      el.style.setProperty('--glow-y', `${c.y * 100}%`);

      loopRef.current = requestAnimationFrame(tick);
    };
    loopRef.current = requestAnimationFrame(tick);
  }, []);

  const stopLoop = useCallback(() => {
    cancelAnimationFrame(loopRef.current);
    if (!wrapRef.current) return;
    const el = wrapRef.current;
    // Ease back to neutral
    el.style.transition = 'transform 0.6s ease, box-shadow 0.6s ease';
    el.style.transform  = '';
    el.style.boxShadow  = '';
    setTimeout(() => {
      if (el) el.style.transition = '';
    }, 620);
  }, []);

  // Entering focus mode: kill the cursor tilt and clear every inline
  // style the rAF loop set, so the CSS expansion transition can own the
  // frame cleanly. Leaving focus mode hands control back to the tilt.
  useEffect(() => {
    focusRef.current = focus;
    if (focus) {
      cancelAnimationFrame(loopRef.current);
      targetRef.current = { x: 0.5, y: 0.5 };
      currentRef.current = { x: 0.5, y: 0.5 };
      const el = wrapRef.current;
      if (el) {
        el.style.transition = '';
        el.style.transform = '';
        el.style.boxShadow = '';
        el.style.removeProperty('--glow-x');
        el.style.removeProperty('--glow-y');
      }
    }
  }, [focus]);

  // Reading mode overrides the hover-driven URL without storing extra state
  const displayUrl = focus ? 'vanessa.dev/about — reader' : url;

  const handleMouseMove = useCallback((e) => {
    if (reducedRef.current || focusRef.current || !wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    targetRef.current = {
      x: (e.clientX - r.left)  / r.width,
      y: (e.clientY - r.top)   / r.height,
    };
  }, []);

  const handleEnter = useCallback(() => {
    if (focusRef.current) return; // no tilt while reading
    setUrl('vanessa.dev/about');
    if (!reducedRef.current) startLoop();
  }, [startLoop]);

  const handleLeave = useCallback(() => {
    if (focusRef.current) return;
    setUrl('vanessa.dev');
    stopLoop();
    targetRef.current  = { x: 0.5, y: 0.5 };
    currentRef.current = { x: 0.5, y: 0.5 };
  }, [stopLoop]);

  return (
    <div
      ref={wrapRef}
      className={`browser-mockup${focus ? ' browser-mockup--focus' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{ willChange: 'transform', transformStyle: 'preserve-3d' }}
    >
      {/* Chrome bar */}
      <div className="browser-mockup__bar">
        <div
          className={`browser-mockup__dots${dotHover ? ' browser-mockup__dots--hover' : ''}`}
          onMouseEnter={() => setDotHover(true)}
          onMouseLeave={() => setDotHover(false)}
        >
          <span className="bmock-dot bmock-dot--red"   />
          {/* Yellow dot doubles as the Focused Reading Mode toggle */}
          <button
            type="button"
            className={`bmock-dot bmock-dot--yellow bmock-dot--btn${focus ? ' is-active' : ''}`}
            onClick={onToggleFocus}
            aria-pressed={focus}
            aria-label={focus ? 'Exit focused reading mode' : 'Enter focused reading mode'}
            title={focus ? 'Exit reading mode' : 'Reading mode'}
          />
          <span className="bmock-dot bmock-dot--green" />
        </div>
        <div className="browser-mockup__url">
          <span key={displayUrl} className="browser-mockup__url-text">{displayUrl}</span>
        </div>
      </div>

      {/* Signifiers — cue the two interactions, then step aside in reading mode */}
      {!focus && (
        <>
          <span className="bmock-cue bmock-cue--click" aria-hidden="true">
            <svg className="bmock-cue__arrow bmock-cue__arrow--curveup" viewBox="0 0 40 34" fill="none">
              <path d="M30 32 C 20 28, 12 20, 11 6" stroke="#febc2e" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M5 12 L11 4 L18 9" stroke="#febc2e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="bmock-cue__note">click for reading mode</span>
          </span>

          <span className="bmock-cue bmock-cue--hover" aria-hidden="true">
            <svg className="bmock-cue__arrow bmock-cue__arrow--up" viewBox="0 0 54 60" fill="none">
              <path d="M46 54 C 42 30, 28 12, 8 8" stroke="#f58a1f" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M6 18 L7 7 L18 10" stroke="#f58a1f" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="bmock-cue__note">psst — hover the words</span>
          </span>
        </>
      )}

      {children}
    </div>
  );
}

export default BrowserMockup;
