import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import './BehindTheScenes.css';

/* ────────────────────────────────────────────────────────────
 * BehindTheScenes — a slower, editorial moment.
 *
 * Left: a curated reader (eyebrow, heading, three glass essay
 * cards). Right: oversized serif "BEHIND THE SCENES" that reveals
 * line-by-line, followed by a personal editorial note. Built from
 * the site's existing tokens — Playfair display, monospace meta,
 * Inter reading text, the #f58a1f accent, and the shared easing.
 * ──────────────────────────────────────────────────────────── */

const EASE = [0.22, 1, 0.36, 1];

/* Thumbnails — subtle line-art in the same hand as the site's other
   SVG previews (quiet, near-black, a whisper of accent). */
function DeskThumb() {
  return (
    <svg className="bts-thumb__art" viewBox="0 0 160 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect x="30" y="46" width="70" height="52" rx="4" className="bts-thumb__fill" />
      <line x1="42" y1="62" x2="88" y2="62" />
      <line x1="42" y1="72" x2="88" y2="72" />
      <line x1="42" y1="82" x2="74" y2="82" />
      <circle cx="120" cy="70" r="15" />
      <path d="M135 66c8 0 8 8 0 8" />
      <line className="bts-thumb__accent" x1="66" y1="30" x2="96" y2="60" />
      <circle className="bts-thumb__dot" cx="66" cy="30" r="2.4" />
    </svg>
  );
}

function GalleryThumb() {
  const cells = [
    [26, 28], [58, 22], [90, 30], [122, 26],
    [30, 66], [62, 60], [94, 68], [126, 64],
  ];
  return (
    <svg className="bts-thumb__art" viewBox="0 0 160 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {cells.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="22" height="28" rx="2" className={i === 5 ? 'bts-thumb__fill-hot' : 'bts-thumb__fill'} />
      ))}
      <line x1="16" y1="16" x2="150" y2="16" className="bts-thumb__accent" />
    </svg>
  );
}

function CoastThumb() {
  return (
    <svg className="bts-thumb__art" viewBox="0 0 160 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <circle className="bts-thumb__dot" cx="80" cy="60" r="9" />
      <line x1="18" y1="78" x2="142" y2="78" />
      <path d="M18 92c14-6 24 4 40 0s24-6 40 0 24 4 44 0" />
      <path d="M18 104c14-6 24 4 40 0s24-6 40 0 24 4 44 0" />
    </svg>
  );
}

const ESSAYS = [
  {
    id: 'ideas-into-products',
    category: 'Process',
    title: 'How I Turn Ideas Into Products',
    desc: 'A peek into the messy middle — how a spark becomes something people can actually hold.',
    date: 'May 12, 2024',
    read: '5 min read',
    Thumb: DeskThumb,
    body: [
      { type: 'lead', text: 'Every product I’ve built started as one restless sentence scribbled somewhere it didn’t belong — a napkin, the back of a receipt, the notes app at 2am. The distance between that sentence and something people can actually use is where all the real work lives.' },
      { type: 'h', text: 'It starts as a sentence' },
      { type: 'p', text: 'Before any code or pixels, I try to say the idea out loud in a single line. If I can’t, it isn’t ready — it’s still a feeling, not a product. That sentence becomes the tuning fork I hold everything against: does this screen serve the sentence? Does this feature? If not, it goes.' },
      { type: 'p', text: 'This is the cheapest, most honest stage. Words cost nothing to throw away, and the ones that survive tend to be the spine of the whole thing.' },
      { type: 'h', text: 'The ugly prototype' },
      { type: 'p', text: 'Then I make the ugliest possible version that works. Grey boxes, placeholder text, no polish. The point isn’t to impress anyone — it’s to feel the idea in my hands as fast as possible. Most ideas that sound brilliant in my head fall apart the moment they’re clickable, and that’s a gift: it means I wasted a day instead of a month.' },
      { type: 'quote', text: 'The prototype isn’t a smaller version of the product. It’s a question you can hold.' },
      { type: 'p', text: 'Only once the grey-box version actually feels good do I let myself care about craft — the type, the motion, the way a transition lands. Polish applied to the wrong idea is just a nicer-looking mistake.' },
      { type: 'h', text: 'Shipping is a decision' },
      { type: 'p', text: 'Nothing is ever “done.” Shipping is choosing a moment to stop and let real people push on it, knowing the next version will be better because of what they break. I’d rather ship something honest and small than sit on something perfect and imaginary.' },
      { type: 'p', text: 'That loop — sentence, ugly prototype, craft, ship, learn — is the whole job. Everything else is just doing it again tomorrow with a little more taste than I had today.' },
    ],
  },
  {
    id: 'engineering-and-design',
    category: 'Life & Work',
    title: 'Balancing Engineering & Design',
    desc: 'Staying curious while juggling the beautiful chaos of building across two crafts.',
    date: 'Apr 28, 2024',
    read: '4 min read',
    Thumb: GalleryThumb,
    body: [
      { type: 'lead', text: 'People like to treat engineering and design as opposites — one logical, one intuitive. I’ve never experienced them that way. To me they’re the same instinct pointed at two ends of the same problem.' },
      { type: 'h', text: 'Two crafts, one question' },
      { type: 'p', text: 'Design asks, “what should this feel like?” Engineering asks, “what will make that true?” When I’m stuck on one, the other usually holds the answer. A layout problem is often really a data problem; a performance problem is often really a scope problem in disguise.' },
      { type: 'p', text: 'Living in both means I never get to hide. I can’t design something the system can’t honestly support, and I can’t ship something technically clean that feels miserable to use. That tension keeps me honest.' },
      { type: 'quote', text: 'Engineering gives me the structure. Design keeps it human. I need both hands.' },
      { type: 'h', text: 'The cost of context-switching' },
      { type: 'p', text: 'It isn’t free. Moving between a Figma canvas and a terminal uses different parts of my brain, and the switch has a tax. So I batch — design-heavy mornings, build-heavy afternoons — and I protect the seams between them instead of pretending they don’t exist.' },
      { type: 'p', text: 'What I get in return is worth the tax: I can carry an idea from a vague feeling all the way to a running interface without handing it off and watching it lose its soul in translation.' },
      { type: 'p', text: 'Balance, for me, isn’t a perfect fifty-fifty. It’s staying curious enough about both crafts that I never stop being a beginner in one of them.' },
    ],
  },
  {
    id: 'curiosity-beats-talent',
    category: 'Lessons',
    title: 'Why Curiosity Beats Talent',
    desc: 'The reminders and truths I keep coming back to, project after project.',
    date: 'Apr 10, 2024',
    read: '6 min read',
    Thumb: CoastThumb,
    body: [
      { type: 'lead', text: 'I’m a first-generation engineer. No one handed me a map. What I had instead was a stubborn need to take things apart and ask one more question than felt reasonable — and it turned out that was the only credential that ever really mattered.' },
      { type: 'h', text: 'Talent is a starting line' },
      { type: 'p', text: 'Talent is real, but it’s just where you begin. I’ve watched naturally gifted people stall the moment things got boring, and I’ve watched relentlessly curious people quietly lap them. Curiosity compounds; talent alone plateaus.' },
      { type: 'p', text: 'The people I admire most aren’t the ones who know the most. They’re the ones who are still a little embarrassed by how much they don’t know — and delighted about it.' },
      { type: 'quote', text: 'I don’t build because I have the answers. I build because I’m fascinated by the questions.' },
      { type: 'h', text: 'Curiosity is a practice' },
      { type: 'p', text: 'It’s easy to romanticize, but curiosity is really just a set of small, unglamorous habits: reading the source instead of the tutorial, asking the “dumb” question in the meeting, rebuilding something that already works just to understand why it does.' },
      { type: 'p', text: 'Teaching fitness taught me the same lesson from a different angle — progress is just showing up and improving by a little, over and over. You don’t need to be gifted to get strong. You need to keep coming back.' },
      { type: 'h', text: 'Stay a beginner' },
      { type: 'p', text: 'So I try to stay a beginner on purpose. It’s the most reliable edge I’ve found: not being the smartest person in the room, but being the one most willing to be wrong on the way to something better.' },
    ],
  },
];

/* Variants — reuse the site's easing; understated distances. */
const group = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
const cards = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
};
const words = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};
const lineReveal = {
  hidden: { y: '112%', opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.85, ease: EASE } },
};

const ArrowIcon = () => (
  <svg viewBox="0 0 24 12" aria-hidden="true">
    <path d="M0 6h21m-5-5 5 5-5 5" />
  </svg>
);

function EssayCard({ essay, onOpen }) {
  const { category, title, desc, date, read, Thumb } = essay;
  return (
    <motion.button
      type="button"
      className="bts-card"
      variants={fadeUp}
      onClick={() => onOpen(essay)}
      aria-label={`Read: ${title}`}
    >
      <span className="bts-card__thumb">
        <Thumb />
      </span>
      <span className="bts-card__body">
        <span className="bts-card__cat">{category}</span>
        <span className="bts-card__title">{title}</span>
        <span className="bts-card__desc">{desc}</span>
        <span className="bts-card__meta">
          <span className="bts-card__meta-text">{date}&nbsp;&nbsp;•&nbsp;&nbsp;{read}</span>
          <span className="bts-card__arrow"><ArrowIcon /></span>
        </span>
      </span>
    </motion.button>
  );
}

/* ── Full-screen editorial article reader ─────────────────────────
   Opens over the page when a card is clicked. Scroll-locked, Escape
   to close, focus moved to the close button and restored on exit. */
function ArticleReader({ essay, onClose }) {
  const closeRef = useRef(null);
  const { category, title, date, read, Thumb, body } = essay;

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <motion.div
      className="bts-reader-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bts-article-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
      onClick={onClose}
    >
      <motion.article
        className="bts-reader"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 18 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <button ref={closeRef} type="button" className="bts-reader__close" onClick={onClose} aria-label="Close article">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>

        <div className="bts-reader__scroll">
          <header className="bts-reader__head">
            <span className="bts-reader__eyebrow">{category}</span>
            <h1 className="bts-reader__title" id="bts-article-title">{title}</h1>
            <div className="bts-reader__meta">
              <span>Vanessa Perez</span>
              <span aria-hidden="true">·</span>
              <span>{date}</span>
              <span aria-hidden="true">·</span>
              <span>{read}</span>
            </div>
            <span className="bts-reader__hero" aria-hidden="true">
              <Thumb />
            </span>
          </header>

          <div className="bts-reader__body">
            {body.map((block, i) => {
              if (block.type === 'h') return <h2 key={i} className="bts-reader__h">{block.text}</h2>;
              if (block.type === 'quote') return <blockquote key={i} className="bts-reader__quote">{block.text}</blockquote>;
              if (block.type === 'lead') return <p key={i} className="bts-reader__lead">{block.text}</p>;
              return <p key={i} className="bts-reader__p">{block.text}</p>;
            })}
            <span className="bts-reader__end" aria-hidden="true">✦</span>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

function BehindTheScenes() {
  const [active, setActive] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <section className="bts" id="reader">
        <div className="bts__inner">
          {/* ── Left — the reader ─────────────────────────────── */}
          <motion.div
            className="bts__reader"
            variants={group}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.span className="bts__eyebrow" variants={fadeUp}>Reader</motion.span>
            <motion.h2 className="bts__heading" variants={fadeUp}>
              Stories, thoughts &amp; lessons
            </motion.h2>
            <motion.p className="bts__lede" variants={fadeUp}>
              The process behind the projects, the lessons I&apos;ve learned,
              and the ideas I keep coming back to.
            </motion.p>

            <motion.div className="bts__cards" variants={cards}>
              {ESSAYS.map((essay) => (
                <EssayCard key={essay.id} essay={essay} onOpen={setActive} />
              ))}
            </motion.div>

            <motion.button
              type="button"
              className="bts__all"
              variants={fadeUp}
              onClick={() => setActive(ESSAYS[0])}
            >
              View all posts
              <ArrowIcon />
            </motion.button>
          </motion.div>

          {/* ── Right — behind the scenes ─────────────────────── */}
          <motion.div
            className="bts__stage"
            variants={group}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.h2 className="bts__giant" variants={words} aria-label="Behind the scenes">
              <span className="bts__giant-line"><motion.span variants={lineReveal}>Behind</motion.span></span>
              <span className="bts__giant-line"><motion.span variants={lineReveal}>The</motion.span></span>
              <span className="bts__giant-line"><motion.span variants={lineReveal}>Scenes</motion.span></span>
            </motion.h2>

            <motion.span className="bts__rule" variants={fadeUp} aria-hidden="true" />

            <motion.h3 className="bts__article-title" variants={fadeUp}>
              Why I Love What I Do
            </motion.h3>

            <motion.div className="bts__article" variants={fadeUp}>
              <p>
                I&apos;m a first-generation engineer, which meant no one handed me a map —
                I found my way by taking things apart and asking one more question than
                felt reasonable. Curiosity was the only credential I ever really had, and
                somewhere along the way it turned out to be the one that mattered.
              </p>
              <p>
                I love the problems that don&apos;t resolve on the first pass. Sitting with
                something hard, watching the shape of a system come into focus, feeling the
                moment the pieces finally click — that&apos;s the part I&apos;d do for free.
                Engineering gives me the structure; design keeps it human. I care as much
                about how something feels to use as whether it runs.
              </p>
              <p>
                So I build across the seams — as an engineer, a designer, a creator, and, on
                the other side of my week, a fitness instructor who&apos;s learned that
                progress is just showing up and improving by a little, over and over. It&apos;s
                all the same instinct: make something people actually enjoy, then make it
                better than it was yesterday.
              </p>
              <p className="bts__article-close">
                I don&apos;t build because I have the answers. I build because I&apos;m
                fascinated by the questions.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {active && <ArticleReader essay={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default BehindTheScenes;
