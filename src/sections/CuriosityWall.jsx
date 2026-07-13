import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import designOfEverydayThings from '../assets/design-of-everyday-things.png';
import bodyrokImg from '../assets/bodyrok.jpg';
import kinfolkImg from '../assets/kinfolk.jpg';
import arduinoImg from '../assets/arduino.jpg';
import tadaoAndoImg from '../assets/tadao-ando.jpg';
import leicaImg from '../assets/leica-m6.jpg';
import lakeTahoeImg from '../assets/lake-tahoe.jpg';
import './CuriosityWall.css';

/* ────────────────────────────────────────────────────────────
 * CuriosityWall — "05 / Curiosity Wall"
 *
 * Less a portfolio section, more a studio wall: inspirations pinned
 * up as paper, prints, clippings, notes and quotes. Built from the
 * site's tokens — Playfair serif, Inter body, monospace meta, the
 * warm beige/gold + #f58a1f accents — plus a Caveat handwriting face
 * for the notes. Framer Motion handles the scroll-in stagger and the
 * lightweight modal; hover lift/tilt is CSS. prefers-reduced-motion
 * is respected via MotionConfig + CSS guards.
 *
 * Photo-kind cards render a CSS-composed placeholder by default with
 * an optional `image` slot — drop a real photo there and it lazy-loads.
 * ──────────────────────────────────────────────────────────── */

const EASE = [0.22, 1, 0.36, 1];

const ITEMS = [
  {
    id: 'bauhaus',
    kind: 'poster',
    fastener: 'tack',
    title: 'Bauhaus',
    capShort: 'Form follows function.',
    capMore: 'The grammar under everything I make.',
    span: 'tall',
    why: [
      'Bauhaus taught me that constraints are a gift. Strip a thing back to geometry, hierarchy and honest materials, and what’s left is usually the truth of it.',
      'I reach for this discipline whenever a design starts decorating itself — it reminds me to remove, not add.',
    ],
  },
  {
    id: 'ando',
    kind: 'photo',
    tone: 'concrete',
    fastener: 'tack',
    title: 'Tadao Ando',
    capShort: 'Silence, concrete, light.',
    capMore: 'Spaces that make you feel something.',
    image: tadaoAndoImg,
    imageAlt: 'A concrete spiral staircase spiralling down through a museum atrium.',
    why: [
      'Ando builds emotion out of almost nothing — raw concrete, a slot of light, a lot of quiet. It’s proof that restraint can be deeply moving.',
      'I come back to his work every few months when I need to remember that empty space is a material too.',
    ],
  },
  {
    id: 'eames',
    kind: 'note',
    fastener: 'tape',
    title: 'Charles Eames',
    quote: 'The details are not the details. They make the design.',
    author: 'Charles Eames',
    capShort: 'Everything is a detail.',
    capMore: 'The small decisions are the design.',
    why: [
      'This is the sentence I quietly repeat while nudging a border by one pixel or rewriting a caption for the fifth time.',
      'The Eameses treated a leg joint with the same seriousness as the whole chair. That’s the standard I want to hold.',
    ],
  },
  {
    id: 'terminal',
    kind: 'terminal',
    fastener: 'clip',
    title: 'CLI',
    capShort: 'The terminal is my comfort zone.',
    capMore: 'A blinking cursor still feels like possibility.',
    span: 'wide',
    why: [
      'Some people relax on a couch; I relax at a prompt. The terminal is where an idea is closest to becoming real.',
      'It’s a reminder that the most powerful interfaces are often the plainest ones.',
    ],
  },
  {
    id: 'leica',
    kind: 'photo',
    tone: 'warm',
    fastener: 'tack',
    title: 'Leica M6',
    capShort: 'Film slows me down.',
    capMore: 'Thirty-six frames makes you mean it.',
    image: leicaImg,
    imageAlt: 'A Leica M6 film camera hanging by its braided strap against green foliage.',
    why: [
      'Shooting film forces intention — you can’t spray and pray. You look longer, you wait, you commit to the frame.',
      'That patience leaks into how I design: fewer, better decisions instead of endless options.',
    ],
  },
  {
    id: 'kinfolk',
    kind: 'photo',
    tone: 'paperish',
    fastener: 'tack',
    title: 'Kinfolk',
    capShort: 'Visual calm.',
    capMore: 'Proof that white space is a feeling.',
    image: kinfolkImg,
    imageAlt: 'An editorial portrait in muted sage tones — tailored, minimal, calm.',
    why: [
      'Kinfolk showed me that a page can breathe. The restraint is the point — it makes you slow down and actually read.',
      'I keep a stack on my desk as a tuning fork for tone.',
    ],
  },
  {
    id: 'wireframe',
    kind: 'sketch',
    fastener: 'clip',
    title: 'Wireframes',
    capShort: 'Keep it simple.',
    capMore: 'Idea → solution, one box at a time.',
    span: 'tall',
    why: [
      'Before pixels, I think in boxes and arrows. Ugly, fast, honest — the sketch is where the real design decisions happen.',
      'If the wireframe doesn’t work in grey, no amount of polish will save it.',
    ],
  },
  {
    id: 'arduino',
    kind: 'photo',
    tone: 'circuit',
    fastener: 'tack',
    title: 'Arduino',
    capShort: 'Physical computing opened a door.',
    capMore: 'The moment code moved something real.',
    image: arduinoImg,
    imageAlt: 'An Arduino UNO board resting on a blue-lit circuit schematic.',
    why: [
      'The first time a line of code made a motor turn, software stopped being abstract. Bits could push atoms.',
      'That thrill is why I keep one wired to a robotic arm on my desk.',
    ],
  },
  {
    id: 'jobs',
    kind: 'quote',
    surface: 'dark',
    fastener: 'tack',
    quote: 'Design is not just what it looks like and feels like. Design is how it works.',
    author: 'Steve Jobs',
    title: 'Steve Jobs',
    capShort: 'Design is how it works.',
    capMore: 'Beauty without function is decoration.',
    span: 'tall',
    why: [
      'This is the line that keeps me from mistaking a pretty screen for a finished product.',
      'The feel of a thing is inseparable from how it behaves under your hands.',
    ],
  },
  {
    id: 'tahoe',
    kind: 'photo',
    tone: 'dusk',
    fastener: 'tack',
    title: 'Lake Tahoe',
    capShort: 'My reset button.',
    capMore: 'Nature = clarity. Every single time.',
    span: 'wide',
    image: lakeTahoeImg,
    imageAlt: 'A dancer’s pose on a granite boulder high above the blue water of Lake Tahoe.',
    why: [
      'When a problem won’t resolve, I drive up to the lake until there’s no signal. The scale of that water and those mountains shrinks the problem back to size.',
      'I always come home with the answer I couldn’t find at my desk.',
    ],
  },
  {
    id: 'barrys',
    kind: 'playlist',
    fastener: 'clip',
    title: 'Road to 50',
    capShort: 'Pain is temporary.',
    capMore: 'The playlist that gets me through the last set.',
    why: [
      'Teaching and training taught me that momentum is built, not felt. The right song is a small system for showing up.',
      'Progress is just improving by a little, over and over.',
    ],
  },
  {
    id: 'bodyrok',
    kind: 'photo',
    tone: 'studio',
    fastener: 'tack',
    title: 'Bodyrok',
    capShort: 'Strong is a practice.',
    capMore: 'The studio keeps my other half honest.',
    image: bodyrokImg,
    imageAlt: 'A mirror photo in a Bodyrok reformer pilates studio, bathed in violet light.',
    why: [
      'On the other side of my week I’m an instructor. It keeps me embodied — a reminder that people, not screens, are the point.',
      'Both crafts are the same instinct: help someone improve, then do it again tomorrow.',
    ],
  },
  {
    id: 'donorman',
    kind: 'photo',
    tone: 'book',
    fastener: 'tape',
    title: 'The Design of Everyday Things',
    capShort: 'Changed how I think about usability.',
    capMore: 'If a door needs a sign, the door failed — not the person.',
    image: designOfEverydayThings,
    imageAlt: 'The cover of “The Design of Everyday Things” by Don Norman.',
    why: [
      'Norman gave me the vocabulary — affordances, signifiers, mapping — and permission to blame the design, never the user.',
      'It’s the book I hand to anyone who wants to understand what I actually do.',
    ],
  },
  {
    id: 'wwdc',
    kind: 'wwdc',
    fastener: 'tack',
    title: 'WWDC',
    capShort: 'Always learning.',
    capMore: 'A yearly reminder of how far craft can go.',
    why: [
      'Every June I block the week off. Watching a platform evolve at that level of care recalibrates my own bar.',
      'It’s equal parts inspiration and homework.',
    ],
  },
  {
    id: 'todo',
    kind: 'todo',
    surface: 'dark',
    fastener: 'clip',
    title: 'This Week',
    list: ['Ship PyCanvas', 'Read 2 chapters', 'Bodyrok classes', 'Shoot content', 'Build something fun'],
    capShort: 'Small steps, every day.',
    capMore: 'The list is the plan. The plan is showing up.',
    span: 'tall',
    why: [
      'Nothing fancy — a running handwritten list. It’s how a scattered week of engineering, design and teaching stays coherent.',
      'Crossing one line off is the smallest, most reliable dopamine I know.',
    ],
  },
  {
    id: 'rams',
    kind: 'quote',
    surface: 'paper',
    fastener: 'tape',
    quote: 'Less, but better.',
    author: 'Dieter Rams',
    title: 'Dieter Rams',
    capShort: 'Simplicity isn’t easy.',
    capMore: 'Ten principles I keep taped above the desk.',
    why: [
      'Rams’ “Weniger, aber besser” is the whole philosophy in three words. Not less for its own sake — less so what remains can be excellent.',
      'It’s the hardest kind of work: subtraction that looks effortless.',
    ],
  },
];

/* ── Entrance variants — handcrafted, not mechanical ─────────── */
const wall = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
const header = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
const pinIn = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 120, damping: 18, mass: 0.9 },
  },
};

const Arrow = () => (
  <svg className="cw-arrow" viewBox="0 0 24 12" aria-hidden="true">
    <path d="M0 6h21m-5-5 5 5-5 5" />
  </svg>
);

const Fastener = ({ type }) => <span className={`cw-fastener cw-fastener--${type}`} aria-hidden="true" />;

/* ── The visual body of a card, by kind ──────────────────────── */
function CardMedia({ item }) {
  switch (item.kind) {
    case 'poster':
      return (
        <span className="cw-poster" aria-hidden="true">
          <span className="cw-poster__head">
            BAUHAUS<b>1919 – 1933</b>
          </span>
          <span className="cw-poster__art">
            <span className="cw-poster__circle" />
            <span className="cw-poster__bars" />
          </span>
          <span className="cw-poster__quote">“Simplicity is the ultimate sophistication.”</span>
        </span>
      );
    case 'terminal':
      return (
        <span className="cw-term" aria-hidden="true">
          <span className="cw-term__bar">
            <i /><i /><i /><em>zsh — vanessa@studio</em>
          </span>
          <span className="cw-term__body">
            <span><b>vanessa@studio</b> ~ % git status</span>
            <span>On branch <b>main</b></span>
            <span>nothing to commit, working tree clean</span>
            <span><b>vanessa@studio</b> ~ % <i className="cw-term__cursor" /></span>
          </span>
        </span>
      );
    case 'sketch':
      return (
        <span className="cw-sketch" aria-hidden="true">
          <span className="cw-sketch__row"><em>IDEA</em><s>→</s><em>SOLUTION</em></span>
          <span className="cw-sketch__wire">
            <span /><span /><span />
          </span>
          <span className="cw-sketch__list">
            <b>· keep it simple</b>
            <b>· hierarchy first</b>
            <b>· whitespace</b>
            <b>· one clear action</b>
          </span>
        </span>
      );
    case 'quote':
      return (
        <span className="cw-quote" aria-hidden="true">
          <span className="cw-quote__text">{item.quote}</span>
          <span className="cw-quote__author">— {item.author}</span>
        </span>
      );
    case 'note':
      return (
        <span className="cw-hand" aria-hidden="true">
          <span className="cw-hand__text">{item.quote}</span>
          <span className="cw-hand__author">— {item.author}</span>
        </span>
      );
    case 'playlist':
      return (
        <span className="cw-play" aria-hidden="true">
          <span className="cw-play__head">
            <span>Barry’s<b>Road to 50</b></span>
            <span className="cw-play__dot" />
          </span>
          <span className="cw-play__tracks">
            {[['Lose Control', 'Teddy Swims'], ['Because Of You', 'Ne-Yo'], ['Don’t Stop', 'Fleetwood Mac']].map(
              ([t, a]) => (
                <span key={t} className="cw-play__track">
                  <i />
                  <span>{t}<b>{a}</b></span>
                </span>
              ),
            )}
          </span>
        </span>
      );
    case 'todo':
      return (
        <span className="cw-todo" aria-hidden="true">
          <span className="cw-todo__head">THIS WEEK:</span>
          <span className="cw-todo__list">
            {item.list.map((line) => (
              <b key={line}>– {line}</b>
            ))}
          </span>
        </span>
      );
    case 'wwdc':
      return (
        <span className="cw-wwdc" aria-hidden="true">
          <span className="cw-wwdc__tag">WWDC 24</span>
          <span className="cw-wwdc__rings">
            <span /><span /><span /><span />
            <span className="cw-wwdc__apple" />
          </span>
          <span className="cw-wwdc__foot">Always learning. Always building.</span>
        </span>
      );
    case 'photo':
    default:
      return (
        <span className={`cw-photo cw-photo--${item.tone || 'warm'}`} aria-hidden={!item.image}>
          {item.image ? (
            <img className="cw-photo__img" src={item.image} alt={item.imageAlt} loading="lazy" />
          ) : (
            <span className="cw-photo__label">{item.title}</span>
          )}
        </span>
      );
  }
}

function Card({ item, onOpen, index }) {
  const rot = (((index * 37) % 5) - 2) * 0.9; // deterministic -1.8..1.8deg
  const paperKinds = ['poster', 'sketch', 'note', 'wwdc'];
  const surface =
    item.surface ||
    (paperKinds.includes(item.kind) ? 'paper' : item.kind === 'photo' ? 'photo' : 'card');
  return (
    <motion.li className="cw-item" variants={pinIn}>
      <button
        type="button"
        className={`cw-card cw-card--${surface} cw-card--${item.kind}${item.span ? ` cw-card--${item.span}` : ''}`}
        style={{ '--rot': `${rot}deg` }}
        onClick={() => onOpen(item)}
        aria-label={`${item.title} — ${item.capShort} Open note.`}
      >
        <Fastener type={item.fastener} />
        <span className="cw-card__media">
          <CardMedia item={item} />
        </span>
        <span className="cw-card__cap">
          <span className="cw-card__cap-title">{item.title}</span>
          <span className="cw-card__cap-short">{item.capShort}</span>
          <span className="cw-card__cap-more">{item.capMore}</span>
        </span>
      </button>
    </motion.li>
  );
}

/* ── Lightweight modal ───────────────────────────────────────── */
function ItemModal({ item, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      className="cw-modal"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <motion.div
        className="cw-modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cw-modal-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 220, damping: 26 }}
      >
        <button ref={closeRef} type="button" className="cw-modal__close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>

        <div className="cw-modal__media">
          <CardMedia item={item} />
        </div>

        <div className="cw-modal__body">
          <span className="cw-modal__eyebrow">From the wall</span>
          <h3 className="cw-modal__title" id="cw-modal-title">{item.title}</h3>
          <span className="cw-modal__rule" aria-hidden="true" />
          <p className="cw-modal__lead">Why this matters to me</p>
          {item.why.map((p, i) => (
            <p key={i} className="cw-modal__para">{p}</p>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function CuriosityWall() {
  const [active, setActive] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <section className="cw" id="curiosity" aria-labelledby="cw-heading">
        <div className="cw__inner">
          {/* ── Header ─────────────────────────────────────────── */}
          <motion.div
            className="cw__header"
            variants={header}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
          >
            <div className="cw__head-lead">
              <motion.span className="cw__eyebrow" variants={fadeUp}>05 / Curiosity Wall</motion.span>
              <motion.h2 className="cw__title" id="cw-heading" variants={fadeUp}>
                <span>Things I</span>
                <span>Can’t Stop</span>
                <span>Thinking About</span>
              </motion.h2>
              <motion.p className="cw__lede" variants={fadeUp}>
                Ideas, objects, books, people, places, and philosophies
                that quietly shape the way I build.
                <em> This wall is constantly evolving.</em>
              </motion.p>
            </div>

            <motion.div className="cw__head-aside" variants={fadeUp}>
              <p className="cw__note">
                A snapshot of what’s on my mind right now.
                Always evolving.
              </p>
              <a className="cw__all" href="#curiosity">
                Explore everything <Arrow />
              </a>
            </motion.div>
          </motion.div>

          {/* ── The wall ───────────────────────────────────────── */}
          <motion.ul
            className="cw__wall"
            variants={wall}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.08 }}
          >
            {ITEMS.map((item, i) => (
              <Card key={item.id} item={item} index={i} onOpen={setActive} />
            ))}
          </motion.ul>
        </div>
      </section>

      <AnimatePresence>
        {active && <ItemModal item={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default CuriosityWall;
