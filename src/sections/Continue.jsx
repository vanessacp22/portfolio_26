import { useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import './Continue.css';

/* ────────────────────────────────────────────────────────────
 * Continue — "07 / Continue the Conversation"
 *
 * The closing page of the publication, not a contact form. A quiet,
 * confident invitation: an editorial list of destinations that each
 * read like the start of another chapter. Built entirely from the
 * site's tokens — Playfair serif, Inter body, monospace meta, the
 * beige/gold + #f58a1f accents. Framer Motion handles the fade-up
 * stagger; hover polish is CSS. prefers-reduced-motion is honoured.
 *
 * All contact values live in DESTINATIONS / FOOTER so they're a
 * one-line edit. `meta` fields surface on hover (repo count, role).
 * ──────────────────────────────────────────────────────────── */

const EASE = [0.22, 1, 0.36, 1];

const EMAIL = 'vanessacp.dev@gmail.com';

const DESTINATIONS = [
  {
    id: 'email',
    kicker: 'Email',
    label: EMAIL,
    lines: ['For collaborations,', 'opportunities,', 'or conversations.'],
    cta: 'Send an email',
    href: `mailto:${EMAIL}`,
    copy: true,
  },
  {
    id: 'github',
    kicker: 'Code Archive',
    label: 'GitHub',
    lines: ['Projects.', 'Experiments.', 'Late-night ideas.'],
    cta: 'Explore GitHub',
    href: 'https://github.com/vanessacp22',
    meta: '24 public repos',
  },
  {
    id: 'youtube',
    kicker: 'Visual Diary',
    label: 'YouTube',
    lines: ['Where I document', 'the process of becoming.'],
    cta: 'Watch videos',
    href: 'https://www.youtube.com/@nessythefinessyyy',
  },
  {
    id: 'linkedin',
    kicker: 'Professional Journal',
    label: 'LinkedIn',
    lines: ['Career updates,', 'writing,', 'and professional milestones.'],
    cta: 'Connect',
    href: 'https://www.linkedin.com/in/vanessa-perez-754375227/',
    meta: 'Software Engineer & Designer',
  },
  {
    id: 'instagram',
    kicker: 'Everyday Moments',
    label: 'Instagram',
    lines: ['Life outside the commits.'],
    cta: 'Follow along',
    href: 'https://www.instagram.com/nessythefinessy/',
  },
];

const FOOTER = {
  place: ['Designed & developed in', 'San Francisco, California.'],
  focus: ['Current focus:', 'Building thoughtful digital experiences.'],
  copyright: '© 2026 Vanessa Perez',
  updated: ['Last updated', 'July 2026'],
};

/* ── Entrance ────────────────────────────────────────────────── */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const Arrow = () => (
  <svg className="ct-arrow" viewBox="0 0 24 12" aria-hidden="true">
    <path d="M0 6h21m-5-5 5 5-5 5" />
  </svg>
);

function Destination({ item, onCopy }) {
  const handleClick = (e) => {
    if (item.copy) {
      e.preventDefault();
      onCopy(item.label);
    }
  };

  const Tag = item.copy ? 'button' : 'a';
  const linkProps = item.copy
    ? { type: 'button', onClick: handleClick }
    : { href: item.href, target: '_blank', rel: 'noopener noreferrer' };

  return (
    <motion.li className="ct-dest" variants={fadeUp}>
      <Tag className="ct-dest__link" {...linkProps}>
        <span className="ct-dest__kicker">{item.kicker}</span>
        <span className="ct-dest__label">
          {item.label}
          {item.meta && <span className="ct-dest__meta">{item.meta}</span>}
        </span>
        <span className="ct-dest__desc">
          {item.lines.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </span>
        <span className="ct-dest__cta">
          {item.cta} <Arrow />
        </span>
      </Tag>
    </motion.li>
  );
}

function Continue() {
  const [toast, setToast] = useState(false);

  const copyEmail = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      /* clipboard blocked — the mailto kicker still works as a fallback */
    }
    setToast(true);
    window.clearTimeout(copyEmail._t);
    copyEmail._t = window.setTimeout(() => setToast(false), 1900);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="ct" id="continue" aria-labelledby="ct-heading">
        <motion.div
          className="ct__inner"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          {/* ── Left column ────────────────────────────────────── */}
          <div className="ct__lead">
            <motion.span className="ct__eyebrow" variants={fadeUp}>
              07 / Continue the Conversation
            </motion.span>
            <motion.h2 className="ct__title" id="ct-heading" variants={fadeUp}>
              <span>Thanks for</span>
              <span>stopping by.</span>
            </motion.h2>
            <motion.p className="ct__lede" variants={fadeUp}>
              Whether it’s engineering, design, content creation,
              or simply exchanging ideas—
              <em> I’d love to hear from you.</em>
            </motion.p>
          </div>

          {/* ── Right column: editorial destinations ───────────── */}
          <ul className="ct__list">
            {DESTINATIONS.map((item) => (
              <Destination key={item.id} item={item} onCopy={copyEmail} />
            ))}
          </ul>
        </motion.div>

        {/* ── Closing line ───────────────────────────────────────── */}
        <motion.p
          className="ct__closing"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1, ease: EASE }}
        >
          Until the next build.
        </motion.p>

        {/* ── Footer ─────────────────────────────────────────────── */}
        <footer className="ct__footer">
          <div className="ct__foot-col">
            <p>
              {FOOTER.place[0]}<br />
              {FOOTER.place[1]}
            </p>
            <p>
              {FOOTER.focus[0]}<br />
              {FOOTER.focus[1]}
            </p>
          </div>
          <div className="ct__foot-col ct__foot-col--end">
            <p>{FOOTER.copyright}</p>
            <p>
              {FOOTER.updated[0]}<br />
              {FOOTER.updated[1]}
            </p>
          </div>
        </footer>

        {/* ── Copy toast ─────────────────────────────────────────── */}
        <AnimatePresence>
          {toast && (
            <motion.div
              className="ct-toast"
              role="status"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg>
              Copied.
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}

export default Continue;
