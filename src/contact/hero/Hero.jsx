import DotField from "./DotField";
import RoleCardDeck from "../../components/cards/RoleCardDeck";
import portrait from "../../vanessa-portrait.png";

function Hero() {
  return (
    <section className="hero">
      {/* Interactive dot field — listens on window, stays reactive under overlays */}
      <div className="hero__dots">
        <DotField
          dotRadius={1.5}
          dotSpacing={18}
          bulgeStrength={40}
          glowRadius={120}
          gradientFrom="rgba(245, 138, 31, 0.16)"
          gradientTo="rgba(245, 138, 31, 0.08)"
          glowColor="#f58a1f"
        />
      </div>

      {/* Layer 1 — ambient depth gradients */}
      <span className="hero__ambient" aria-hidden="true" />

      {/* Layer 2 — environmental oversized name (painted in, dim, soft) */}
      <h1 className="hero__name" aria-hidden="true">VANESSA</h1>

      {/* Layer 3 — portrait anchor: soft halo lifts it off the type */}
      <span className="hero__portrait-halo" aria-hidden="true" />
      <img src={portrait} alt="Vanessa Perez" className="hero__portrait" />

      {/* ── Left column — index, eyebrow, serif headline ── */}
      <div className="hero__lead">
        <span className="hero__index">01</span>
        <p className="hero__eyebrow">
          Let&apos;s build<br />
          something<br />
          great together
          <span className="hero__eyebrow-rule" aria-hidden="true" />
        </p>
        <h2 className="hero__headline">
          I design,<br />
          build, and<br />
          create <em>digital<br />experiences.</em>
        </h2>
      </div>

      {/* ── Handwritten annotation + arrow (top-right) ── */}
      <div className="hero__annotation-wrap">
        <p className="hero__annotation">let&apos;s build something<br />great together</p>
        <svg className="hero__annotation-arrow" viewBox="0 0 60 50" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 4 C20 2, 50 10, 54 44" stroke="#f58a1f" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M46 38 L54 44 L48 50" stroke="#f58a1f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>

      {/* ── Vertical scroll label (left edge) ── */}
      <span className="hero__scroll-vertical" aria-hidden="true">Scroll to explore</span>

      {/* ── Role cards ── */}
      <div className="hero__role-deck">
        <RoleCardDeck />
      </div>

      {/* ── Bottom status bar ── */}
      <div className="hero__footer">
        <span className="hero__page">01<span>/</span>06</span>

        <span className="hero__mouse" aria-hidden="true">
          <svg viewBox="0 0 20 30">
            <rect x="1" y="1" width="18" height="28" rx="9" />
            <line x1="10" y1="7" x2="10" y2="12" />
          </svg>
        </span>

        <a className="hero__explore" href="#work">
          Explore my work
          <svg className="hero__explore-arrow" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="11" />
            <path d="M8 12h8m-3-3 3 3-3 3" />
          </svg>
        </a>
      </div>
    </section>
  );
}

export default Hero;
