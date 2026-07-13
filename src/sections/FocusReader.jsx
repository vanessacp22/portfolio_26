import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './FocusReader.css';

/* ────────────────────────────────────────────────────────────
 * FocusReader — the browser's "Focused Reading Mode" interior.
 *
 * An elevated, editorial light "page" that lives inside the dark
 * browser chrome (which already supplies the dots + address bar):
 * a hero quote, a short intro, two accordion philosophies, and a
 * lower band pairing a "Why?" card + metrics with a media preview.
 * Apple/Linear-style easing, no bounce.
 * ──────────────────────────────────────────────────────────── */

const EASE = [0.22, 1, 0.36, 1];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.4, ease: EASE, staggerChildren: 0.08, delayChildren: 0.15 },
  },
  exit: { opacity: 0, transition: { duration: 0.3, ease: EASE } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

const ACCORDIONS = [
  {
    id: 'design',
    title: 'Design philosophy',
    body: 'Good design is mostly subtraction. I start by removing noise until only the essential remains, then spend my energy on rhythm, hierarchy and motion — the details that make a product feel considered rather than assembled.',
  },
  {
    id: 'engineering',
    title: 'Engineering philosophy',
    body: 'I build interfaces the way I’d want to maintain them: small, predictable pieces, honest state, and animation that respects the user’s machine and attention. Performance and accessibility are the foundation, not an afterthought.',
  },
];

const METRICS = [
  { value: '12', label: 'Months experience' },
  { value: '10+', label: 'Projects shipped' },
  { value: '5', label: 'Production apps' },
  { value: '∞', label: 'Ideas in queue' },
];

/* Hamburger that morphs into an X as the row expands to reveal text */
function Hamburger() {
  return (
    <span className="fr__ham" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

function Accordion({ title, body, open, onToggle }) {
  return (
    <div className={`fr__acc${open ? ' is-open' : ''}`}>
      <button className="fr__acc-head" onClick={onToggle} aria-expanded={open}>
        <span className="fr__acc-title">{title}</span>
        <Hamburger />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="fr__acc-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <p className="fr__acc-body">{body}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FocusReader() {
  const [openId, setOpenId] = useState('design');
  const toggle = (id) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <motion.div
      className="focus-reader"
      variants={container}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      <motion.span className="fr__label" variants={item}>
        // about
      </motion.span>

      {/* Hero quote — elevated card that overlaps the top */}
      <motion.blockquote className="fr__quote" variants={item}>
        I’m building at the intersection of design and code.
      </motion.blockquote>

      <motion.p className="fr__intro" variants={item}>
        I’m a design engineer who lives between how something looks and how it
        works — caring about the texture of an interface as much as the
        architecture underneath it.
      </motion.p>

      {/* Accordion philosophies */}
      <motion.div className="fr__accordions" variants={item}>
        {ACCORDIONS.map((a) => (
          <Accordion
            key={a.id}
            title={a.title}
            body={a.body}
            open={openId === a.id}
            onToggle={() => toggle(a.id)}
          />
        ))}
      </motion.div>

      {/* Lower band — Why? + metrics on the left, media preview on the right */}
      <motion.div className="fr__lower" variants={item}>
        <div className="fr__why-col">
          <div className="fr__why-card">
            <span className="fr__why-mark">Why?</span>
          </div>

          <p className="fr__why-text">
            Interfaces are where ideas meet people. I build to turn vague
            intentions into something tangible, fast, and genuinely pleasant to
            use.
          </p>

          <div className="fr__metrics">
            {METRICS.map((m) => (
              <div key={m.label} className="fr__metric">
                <span className="fr__metric-value">{m.value}</span>
                <span className="fr__metric-label">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        <button className="fr__media" type="button" aria-label="Play latest video">
          <span className="fr__media-eyebrow">Building in public</span>
          <span className="fr__media-play" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M9 7.2 17.5 12 9 16.8Z" />
            </svg>
          </span>
          <span className="fr__media-caption">Latest video</span>
        </button>
      </motion.div>
    </motion.div>
  );
}

export default FocusReader;
