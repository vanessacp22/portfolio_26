import pycanvasSkulpt from '../assets/pycanvas-skulpt.jpg';
import './CurrentlyBuilding.css';

/* ────────────────────────────────────────────────────────────
 * CurrentlyBuilding — an exhibition catalog, not a dashboard.
 *
 * One project per row: a huge orange chapter number, a serif name,
 * a single mono descriptor, a "Current Obsession" hook, and a large
 * magazine-scale preview. Minimal copy, lots of whitespace, thin
 * dividers — built to create curiosity, not to explain everything.
 * ──────────────────────────────────────────────────────────── */

/* ── Preview 01 — PyCanvas: code fragment + turtle spirograph ── */
const CODE = [
  ['import', ' turtle'],
  ['t', ' = turtle.Turtle()'],
  ['', ''],
  ['for', ' i in range(36):'],
  ['', '    t.forward(100)'],
  ['', '    t.right(170)'],
  ['turtle', '.done()'],
];
function PyCanvasPreview() {
  return (
    <div className="cb-prev cb-prev--code">
      <img className="cb-prev__bg" src={pycanvasSkulpt} alt="" aria-hidden="true" />
      <div className="cb-code">
        {CODE.map((ln, i) => (
          <div className="cb-code__row" key={i}>
            <span className="cb-code__ln">{i + 1}</span>
            <span className="cb-code__tx">
              <span className="cb-code__kw">{ln[0]}</span>
              {ln[1]}
            </span>
          </div>
        ))}
      </div>
      <div className="cb-spiro">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <ellipse key={i} cx="60" cy="60" rx="22" ry="52" transform={`rotate(${i * 20} 60 60)`} />
          ))}
          <circle cx="60" cy="60" r="3" className="cb-spiro__dot" />
        </svg>
      </div>
    </div>
  );
}

/* ── Preview 02 — MacroTracker: nutrition dashboard ──────────── */
function Ring({ pct, color, value, label }) {
  const r = 16;
  const c = 2 * Math.PI * r;
  return (
    <div className="cb-ring">
      <svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r={r} className="cb-ring__bg" />
        <circle
          cx="20"
          cy="20"
          r={r}
          className="cb-ring__fg"
          stroke={color}
          strokeDasharray={`${(c * pct).toFixed(1)} ${c.toFixed(1)}`}
          transform="rotate(-90 20 20)"
        />
      </svg>
      <span className="cb-ring__val">{value}</span>
      <span className="cb-ring__lbl">{label}</span>
    </div>
  );
}
function MacroPreview() {
  const bars = [40, 58, 34, 70, 52, 80, 46];
  return (
    <div className="cb-prev cb-prev--macro">
      <div className="cb-macro__left">
        <span className="cb-macro__today">Today</span>
        <div className="cb-macro__rings">
          <Ring pct={0.72} color="#8a8f99" value="170g" label="Protein" />
          <Ring pct={0.6} color="#5b7fb0" value="209g" label="Carbs" />
          <Ring pct={0.84} color="#f58a1f" value="64g" label="Fat" />
        </div>
        <span className="cb-macro__kcal">
          1,842 <span className="cb-macro__kcal-total">/ 2,200 kcal</span>
        </span>
      </div>
      <div className="cb-macro__right">
        <span className="cb-macro__cap">Weekly Progress</span>
        <svg className="cb-macro__line" viewBox="0 0 120 36" preserveAspectRatio="none" aria-hidden="true">
          <polyline points="0,28 20,22 40,25 60,14 80,18 100,8 120,12" />
          <circle cx="100" cy="8" r="2.4" className="cb-macro__line-dot" />
        </svg>
        <span className="cb-macro__cap">Calories Intake</span>
        <div className="cb-macro__bars">
          {bars.map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Preview 03 — Aggregator: system architecture diagram ────── */
function AggregatorPreview() {
  return (
    <div className="cb-prev cb-prev--arch">
      <svg viewBox="0 0 320 150" className="cb-arch" aria-hidden="true">
        <g className="cb-arch__lines">
          <path d="M86 36 H140 V62" />
          <path d="M86 110 H140 V88" />
          <path d="M180 75 H210" />
          <path d="M160 90 V120 H210" />
          <path d="M234 62 V40 H250" />
          <path d="M234 88 V120 H250" />
        </g>
        <g className="cb-arch__node">
          <rect x="16" y="22" width="70" height="28" rx="4" />
          <text x="51" y="39">SUPPLIERS</text>
        </g>
        <g className="cb-arch__node">
          <rect x="16" y="96" width="70" height="28" rx="4" />
          <text x="51" y="113">INVENTORY</text>
        </g>
        <g className="cb-arch__node cb-arch__node--hot">
          <rect x="140" y="62" width="40" height="26" rx="4" />
          <text x="160" y="73">MATCHING</text>
          <text x="160" y="83">ENGINE</text>
        </g>
        <g className="cb-arch__node">
          <rect x="125" y="120" width="70" height="24" rx="4" />
          <text x="160" y="135">ORDERS</text>
        </g>
        <g className="cb-arch__node">
          <rect x="250" y="22" width="66" height="28" rx="4" />
          <text x="283" y="39">BUYERS</text>
        </g>
        <g className="cb-arch__node">
          <rect x="250" y="108" width="66" height="28" rx="4" />
          <text x="283" y="125">LOGISTICS</text>
        </g>
      </svg>
    </div>
  );
}

/* ── Preview 04 — Portfolio: typography studies ──────────────── */
function PortfolioPreview() {
  const scale = [
    ['01', 'Heading'],
    ['02', 'Body'],
    ['03', 'Caption'],
    ['04', 'Label'],
  ];
  return (
    <div className="cb-prev cb-prev--type">
      <div className="cb-type__specimen">
        <span className="cb-type__guide cb-type__guide--cap"><b>cap height</b></span>
        <span className="cb-type__guide cb-type__guide--x"><b>x-height</b></span>
        <span className="cb-type__guide cb-type__guide--base"><b>baseline</b></span>
        <span className="cb-type__aa">Aa</span>
      </div>
      <div className="cb-type__scale">
        {scale.map(([n, label]) => (
          <span className="cb-type__scale-row" key={n}>
            <i>{n}</i>
            <span>{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const PROJECTS = [
  {
    num: '01',
    title: 'PyCanvas',
    category: 'Browser Python Runtime',
    obsession: 'Making Python feel native in the browser.',
    href: 'https://github.com/vanessacp22/PyCanvas-edu',
    Preview: PyCanvasPreview,
  },
  {
    num: '02',
    title: 'MacroTracker',
    category: 'Native Nutrition Tracker',
    obsession: 'Designing nutrition tracking that disappears.',
    href: 'https://github.com/vanessacp22/fitness_tracker',
    Preview: MacroPreview,
  },
  {
    num: '03',
    title: 'Aggregator Platform',
    category: 'B2B Marketplace',
    obsession: 'Marketplace architecture.',
    Preview: AggregatorPreview,
  },
  {
    num: '04',
    title: 'Portfolio v3',
    category: 'Editorial Portfolio',
    obsession: 'Building an editorial portfolio.',
    Preview: PortfolioPreview,
  },
];

function ProjectRow({ project }) {
  const { num, title, category, obsession, href, Preview } = project;
  const isExternal = href && href.startsWith('http');
  return (
    <article className="cb-row">
      <div className="cb-row__text">
        <span className="cb-row__num">{num}</span>
        <h3 className="cb-row__title">{title}</h3>
        <span className="cb-row__cat">{category}</span>

        <div className="cb-row__obsession">
          <span className="cb-row__obsession-label">Current Obsession</span>
          <p className="cb-row__obsession-line">{obsession}</p>
        </div>

        <a
          className="cb-row__open"
          href={href || '#building'}
          {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          Open Project
          <svg viewBox="0 0 24 12" aria-hidden="true"><path d="M0 6h21m-5-5 5 5-5 5" /></svg>
        </a>
      </div>

      <div className="cb-row__preview">
        <Preview />
      </div>
    </article>
  );
}

function CurrentlyBuilding() {
  return (
    <section className="cb" id="building">
      <span className="cb__plus" aria-hidden="true">+</span>
      <span className="cb__folder" aria-hidden="true">
        <svg viewBox="0 0 160 200" preserveAspectRatio="none">
          <path d="M2 2h120l36 36v160H2Z" />
        </svg>
      </span>

      <header className="cb__header">
        <span className="cb__label">// CURRENTLY BUILDING</span>
        <div className="cb__head-grid">
          <h2 className="cb__title">
            Currently<br />
            <em className="cb__title-accent">Building.</em>
          </h2>
          <div className="cb__intro-wrap">
            <span className="cb__intro-rule" aria-hidden="true" />
            <p className="cb__intro">
              A look at what’s on the bench right now — across engineering,
              design, and product.
            </p>
          </div>
        </div>
      </header>

      <div className="cb__rows">
        {PROJECTS.map((p) => (
          <ProjectRow key={p.num} project={p} />
        ))}
      </div>

      <footer className="cb__footer">
        <span className="cb__spark" aria-hidden="true">✦</span>
        <span className="cb__footer-text">Always shipping. Always learning.</span>
        <span className="cb__footer-sub">These projects evolve daily.</span>
        <a className="cb__footer-link" href="#building">
          See all projects
          <svg viewBox="0 0 24 12" aria-hidden="true"><path d="M0 6h21m-5-5 5 5-5 5" /></svg>
        </a>
      </footer>
    </section>
  );
}

export default CurrentlyBuilding;
