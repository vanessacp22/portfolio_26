import { useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import pycanvasSkulpt from '../assets/pycanvas-skulpt.jpg';
import cohort33Cover from '../assets/cohort33.jpg';
import bodyrokCover from '../assets/bodyrok-cover.jpg';
import './SelectedWork.css';

/* ────────────────────────────────────────────────────────────
 * SelectedWork — "04 / Selected Work"
 *
 * Not a card grid. Six projects presented as tall, collectible
 * editorial magazine covers, layered on a near-black table with
 * slight rotation, overlap and perspective. Built entirely from
 * the site's existing tokens — Playfair display serif, Inter body,
 * monospace meta — with a warm beige/gold accent alongside the
 * house #f58a1f. Filtering re-flows the covers with Framer Motion
 * layout animation; prefers-reduced-motion is respected via
 * MotionConfig + CSS guards.
 *
 * The cover artwork is CSS-composed by default (no external files,
 * nothing to break). Each project has an optional `image` slot —
 * drop a real 4:5 photograph there and it lazy-loads over the art.
 * ──────────────────────────────────────────────────────────── */

const EASE = [0.22, 1, 0.36, 1];

const FILTERS = ['All', 'Products', 'Interfaces', 'Systems', 'Experiments', 'Writing', 'Motion'];

const PROJECTS = [
  {
    id: 'pycanvas',
    number: '01',
    title: 'PyCanvas',
    category: 'Education / Product',
    tags: ['Products'],
    desc: 'A browser-native Python runtime built for learning, experimenting, and creating.',
    href: '#pycanvas',
    tone: 'pycanvas',
    image: pycanvasSkulpt,
    imageAlt: 'The PyCanvas / skulpt runtime source open in a code editor.',
  },
  {
    id: 'warehouse',
    number: '02',
    title: 'Warehouse Aggregator',
    category: 'Systems / Platform',
    tags: ['Systems'],
    desc: 'A B2B platform connecting warehouses and suppliers through intelligent sourcing and procurement.',
    href: '#warehouse-aggregator',
    tone: 'warehouse',
    image: null, // → '/covers/warehouse.jpg'
    imageAlt: 'A forklift moving down a tall, softly lit warehouse aisle.',
  },
  {
    id: 'cohort33',
    number: '03',
    title: 'Cohort 33 Directory',
    category: 'Branding / Directory',
    tags: ['Interfaces'],
    desc: 'A digital hub for Dev/Mission featuring instructors, resources, and community in one unified experience.',
    href: '#cohort-33',
    tone: 'cohort',
    image: cohort33Cover,
    imageAlt: 'The Cohort 33 directory interface showing instructor profile cards.',
  },
  {
    id: 'xarm',
    number: '04',
    title: 'xArm Control System',
    category: 'Embedded / Hardware',
    tags: ['Systems'],
    desc: 'A custom control system for a 6DOF robotic arm using Raspberry Pi and Arduino.',
    href: '#xarm',
    tone: 'xarm',
    image: null, // → awaiting re-sent robot photo
    imageAlt: 'A circuit board and control electronics wired to a robotic arm.',
  },
  {
    id: 'bodyrok',
    number: '05',
    title: 'Bodyrok Studios',
    category: 'Content / Media',
    tags: ['Writing'],
    desc: 'Content strategy, social media, and branding for boutique fitness studios.',
    href: '#bodyrok',
    tone: 'bodyrok',
    image: bodyrokCover,
    imageAlt: 'A purple neon sign reading “Be a badass with a good ass” in a fitness studio.',
  },
  {
    id: 'amenti',
    number: '06',
    title: 'Amenti Archive',
    category: 'Experiments / Archive',
    tags: ['Experiments', 'Motion'],
    desc: 'An ongoing exploration in interactive storytelling and immersive web experiences.',
    href: '#amenti',
    tone: 'amenti',
    image: null, // → '/covers/amenti.jpg'
    imageAlt: 'A glowing circular portal over a dark, misty landscape.',
  },
  {
    id: 'physics',
    number: '07',
    title: 'Physics Simulator',
    category: 'Engineering / Simulation',
    tags: ['Systems', 'Experiments'],
    desc: 'A 2D rigid-body physics sandbox written in C++, compiled to WebAssembly and playable in the browser.',
    href: 'https://vanessacp22.github.io/PhysicsSimulator/',
    external: true,
    tone: 'physics',
    image: null,
    imageAlt: 'Colored physics particles scattered across a dark simulation canvas.',
  },
];

/* Reveal variants — the site's easing, understated distances. */
const header = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.04 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const Arrow = () => (
  <svg className="sw-arrow" viewBox="0 0 24 12" aria-hidden="true">
    <path d="M0 6h21m-5-5 5 5-5 5" />
  </svg>
);

function Cover({ project }) {
  const [line1, line2] = project.category.split(' / ');
  return (
    <a
      className={`sw-cover sw-cover--${project.tone}`}
      href={project.href}
      {...(project.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      aria-label={`${project.title} — ${project.category}. ${project.desc}`}
    >
      {project.image && (
        <img className="sw-cover__img" src={project.image} alt={project.imageAlt} loading="lazy" />
      )}
      <span className="sw-cover__scrim" aria-hidden="true" />
      <span className="sw-cover__frame" aria-hidden="true" />

      <span className="sw-cover__inner">
        <span className="sw-cover__top">
          <span className="sw-cover__num">{project.number}</span>
          <span className="sw-cover__cat">
            {line1}
            {line2 && <><br />{line2}</>}
          </span>
        </span>

        <span className="sw-cover__foot">
          <span className="sw-cover__title">{project.title}</span>
          <span className="sw-cover__rule" aria-hidden="true" />
          <span className="sw-cover__desc">{project.desc}</span>
          <span className="sw-cover__view">
            {project.external ? 'Launch Demo' : 'View Exhibit'} <Arrow />
          </span>
        </span>
      </span>
    </a>
  );
}

function SelectedWork() {
  const [active, setActive] = useState('All');
  const visible =
    active === 'All' ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(active));

  return (
    <MotionConfig reducedMotion="user">
      <section className="sw" id="work" aria-labelledby="sw-heading">
        <div className="sw__inner">
          {/* ── Header ─────────────────────────────────────────── */}
          <motion.div
            className="sw__header"
            variants={header}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
          >
            <div className="sw__head-lead">
              <motion.span className="sw__eyebrow" variants={fadeUp}>
                04 / Selected Work
              </motion.span>
              <motion.h2 className="sw__title" id="sw-heading" variants={fadeUp}>
                <span>Selected</span>
                <span>Work</span>
              </motion.h2>
              <motion.p className="sw__lede" variants={fadeUp}>
                A curated collection of projects at the intersection
                of code, design, and human-centered thinking.
              </motion.p>
            </div>

            <motion.div className="sw__head-aside" variants={fadeUp}>
              <p className="sw__note">
                Each project is a case study in solving
                real problems through clean systems,
                intentional design, and attention to detail.
              </p>
              <a className="sw__all" href="#work">
                View all projects <Arrow />
              </a>
            </motion.div>
          </motion.div>

          {/* ── Filters ────────────────────────────────────────── */}
          <motion.nav
            className="sw__filters"
            aria-label="Filter projects by discipline"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
          >
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`sw__filter${active === filter ? ' is-active' : ''}`}
                aria-pressed={active === filter}
                onClick={() => setActive(filter)}
              >
                {filter}
              </button>
            ))}
          </motion.nav>

          {/* ── Magazine covers — a single tilted plane in 3D ────
             NOTE: the covers sit under a `perspective` + rotated
             ancestor (.sw__plane). Framer Motion `layout` measures
             the projected box and would apply a corrective transform
             that flattens the plane — so we deliberately avoid `layout`
             and animate opacity only. The CSS owns all transforms. */}
          <div className="sw__stage">
            <div className="sw__plane">
              <ul className="sw__grid">
                <AnimatePresence>
                  {visible.map((project) => (
                    <motion.li
                      key={project.id}
                      className="sw__slot"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.6, ease: EASE }}
                    >
                      <Cover project={project} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>
          </div>

          {/* ── Outro strip ────────────────────────────────────── */}
          <div className="sw__outro">
            <span className="sw__outro-left">✦&nbsp;&nbsp;Curated. Intentional. Impactful.</span>
            <span className="sw__outro-count">01 —— {String(PROJECTS.length).padStart(2, '0')}</span>
            <span className="sw__outro-right">Scroll to explore</span>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default SelectedWork;
