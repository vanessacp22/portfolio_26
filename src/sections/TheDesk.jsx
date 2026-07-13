import { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import deskImg from '../assets/desk.png';
import './TheDesk.css';

/* ────────────────────────────────────────────────────────────
 * TheDesk — "06 / The Workspace"
 *
 * The quiet ending. A single warm, after-hours photograph of the
 * desk fills the frame. Nothing announces itself: the room fades up
 * as if your eyes are adjusting, the whole scene drifts a few pixels
 * with the cursor, and invisible hotspots over the real objects
 * reward the curious with a soft "+" and a floating note.
 *
 * Built from the site's tokens — Playfair serif, Inter body,
 * monospace meta, the beige/gold + #f58a1f accents. Only opacity and
 * transform animate; the "brighten on hover" is a cheap masked glow,
 * not a filter. Desktop hovers; coarse-pointer taps open a bottom
 * sheet. prefers-reduced-motion is honoured via MotionConfig + CSS.
 * ──────────────────────────────────────────────────────────── */

const EASE = [0.22, 1, 0.36, 1];

/* Object hotspots, positioned as % of the photograph.
 * `side` is where the floating card opens so it never clips the frame. */
const SPOTS = [
  {
    id: 'monitor',
    x: 77, y: 27, r: 8,
    side: 'left',
    title: 'What’s Next',
    body: 'Usually ten unfinished ideas.',
  },
  {
    id: 'smiski',
    x: 31, y: 46, r: 4,
    side: 'right',
    title: 'Desk Supervisors',
    body: 'They’ve watched every project I’ve ever built.',
  },
  {
    id: 'books',
    x: 24, y: 62, r: 6,
    side: 'right',
    title: 'Reading List',
    body: 'Books that have shaped how I think about design, systems, and people.',
    cta: 'See Collection →',
  },
  {
    id: 'laptop',
    x: 47, y: 59, r: 7,
    side: 'top',
    title: 'PyCanvas',
    body: 'The project currently occupying my mind.',
    cta: 'Read Case Study →',
  },
  {
    id: 'camera',
    x: 69, y: 75, r: 5,
    side: 'top',
    title: 'Content Creation',
    body: 'Sharing what I’m learning has become part of how I learn.',
  },
  {
    id: 'socks',
    x: 87, y: 83, r: 5,
    side: 'top',
    title: 'Movement',
    body: 'Teaching fitness reminds me that great products have rhythm.',
  },
  {
    id: 'pi',
    x: 55, y: 89, r: 5,
    side: 'top',
    title: 'Physical Computing',
    body: 'The moment software became something you could hold.',
  },
  {
    id: 'coffee',
    x: 40, y: 83, r: 5,
    side: 'top',
    title: 'Fuel',
    body: 'Required. No further explanation.',
  },
  {
    id: 'notebook',
    x: 22, y: 85, r: 6,
    side: 'right',
    title: 'Notebook',
    body: 'Every project starts with pen and paper. Most of the ideas that become software begin here.',
    cta: 'View Sketches →',
  },
];

/* ── Entrance — the room comes up like eyes adjusting ─────────── */
const room = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 1.5, ease: EASE } },
};
const copy = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.35 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

/* ── The floating note that fades in beside a hotspot ─────────── */
function SpotCard({ spot, follow }) {
  return (
    <motion.div
      className={`desk-card desk-card--${spot.side}`}
      style={{ x: follow.x, y: follow.y }}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <span className="desk-card__title">{spot.title}</span>
      <span className="desk-card__body">{spot.body}</span>
      {spot.cta && <span className="desk-card__cta">{spot.cta}</span>}
    </motion.div>
  );
}

function TheDesk() {
  const sceneRef = useRef(null);
  const [active, setActive] = useState(null); // hovered/tapped spot id
  const [coarse, setCoarse] = useState(false); // touch / tap devices
  const [hint, setHint] = useState(false); // CTA nudge → reveal the "+" markers

  // Pointer position, normalised to -0.5..0.5, smoothed.
  const px = useSpring(useMotionValue(0), { stiffness: 90, damping: 20, mass: 0.6 });
  const py = useSpring(useMotionValue(0), { stiffness: 90, damping: 20, mass: 0.6 });

  // Layered parallax — the window/back moves least, foreground a little more.
  const sceneX = useTransform(px, (v) => v * 10);
  const sceneY = useTransform(py, (v) => v * 10);
  const foreX = useTransform(px, (v) => v * 16);
  const foreY = useTransform(py, (v) => v * 16);
  // The card drifts a touch with the cursor — never bouncing.
  const cardX = useTransform(px, (v) => v * 6);
  const cardY = useTransform(py, (v) => v * 6);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)');
    const set = () => setCoarse(mq.matches);
    set();
    mq.addEventListener?.('change', set);
    return () => mq.removeEventListener?.('change', set);
  }, []);

  const onMove = (e) => {
    if (coarse) return;
    const rect = sceneRef.current?.getBoundingClientRect();
    if (!rect) return;
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
    if (!coarse) setActive(null);
  };

  const openCTA = () => {
    setHint(true);
    window.clearTimeout(openCTA._t);
    openCTA._t = window.setTimeout(() => setHint(false), 2600);
  };

  const activeSpot = SPOTS.find((s) => s.id === active) || null;

  return (
    <MotionConfig reducedMotion="user">
      <section className="desk" id="workspace" aria-labelledby="desk-heading">
        <motion.div
          className="desk__scene"
          ref={sceneRef}
          variants={room}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          {/* ── The photograph + everything pinned to it ─────────── */}
          <motion.div className="desk__plate" style={{ x: sceneX, y: sceneY }}>
            <img
              className="desk__img"
              src={deskImg}
              alt="A warm, dimly lit desk at night: a laptop showing PyCanvas, an open
                   notebook, stacked books, a coffee mug, a camera and the city lights
                   through the window behind."
              loading="lazy"
              draggable="false"
            />

            {/* Ambient life — lamp breathes, monitor + window glow faintly */}
            <span className="desk__amb desk__amb--lamp" aria-hidden="true" />
            <span className="desk__amb desk__amb--monitor" aria-hidden="true" />
            <span className="desk__amb desk__amb--window" aria-hidden="true" />
            <span className="desk__dust" aria-hidden="true">
              <i /><i /><i /><i />
            </span>

            {/* ── Hotspots ───────────────────────────────────────── */}
            <div className={`desk__spots${hint ? ' is-hinting' : ''}`}>
              {SPOTS.map((s) => {
                const isOn = active === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    className={`desk-spot${isOn ? ' is-active' : ''}`}
                    style={{
                      '--x': `${s.x}%`,
                      '--y': `${s.y}%`,
                      '--r': `${s.r}vw`,
                    }}
                    aria-label={`${s.title}. ${s.body}`}
                    aria-expanded={isOn}
                    onPointerEnter={() => !coarse && setActive(s.id)}
                    onFocus={() => setActive(s.id)}
                    onClick={() => coarse && setActive((p) => (p === s.id ? null : s.id))}
                  >
                    <span className="desk-spot__glow" aria-hidden="true" />
                    <span className="desk-spot__mark" aria-hidden="true">
                      <svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12" /></svg>
                    </span>
                    {/* Desktop: card anchored to the object */}
                    {!coarse && (
                      <AnimatePresence>
                        {isOn && (
                          <SpotCard spot={s} follow={{ x: cardX, y: cardY }} />
                        )}
                      </AnimatePresence>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* ── Foreground grain / vignette (moves a little more) ── */}
          <motion.span
            className="desk__vignette"
            style={{ x: foreX, y: foreY }}
            aria-hidden="true"
          />

          {/* ── Left-side editorial overlay ──────────────────────── */}
          <motion.div
            className="desk__overlay"
            variants={copy}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
          >
            <motion.span className="desk__eyebrow" variants={fadeUp}>
              06 / The Workspace
            </motion.span>
            <motion.h2 className="desk__title" id="desk-heading" variants={fadeUp}>
              <span>Where</span>
              <span>Ideas</span>
              <span>Become</span>
              <span>Real</span>
            </motion.h2>
            <motion.p className="desk__lede" variants={fadeUp}>
              This isn’t just where I work. It’s where projects begin,
              ideas evolve, and curiosity turns into something tangible.
            </motion.p>
            <motion.button
              type="button"
              className="desk__cta"
              variants={fadeUp}
              onClick={openCTA}
            >
              Explore my workspace
              <svg className="desk__cta-arrow" viewBox="0 0 24 12" aria-hidden="true">
                <path d="M0 6h21m-5-5 5 5-5 5" />
              </svg>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* ── Mobile / tap: card slides up from the bottom ─────────── */}
        <AnimatePresence>
          {coarse && activeSpot && (
            <motion.div
              className="desk-sheet"
              role="dialog"
              aria-label={activeSpot.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.42, ease: EASE }}
            >
              <button
                type="button"
                className="desk-sheet__close"
                onClick={() => setActive(null)}
                aria-label="Close"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
              <span className="desk-card__title">{activeSpot.title}</span>
              <span className="desk-card__body">{activeSpot.body}</span>
              {activeSpot.cta && <span className="desk-card__cta">{activeSpot.cta}</span>}
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}

export default TheDesk;
