import DotField from "./DotField";
import RoleCardDeck from "../../components/cards/RoleCardDeck";
import SideCards from "./SideCards";
import portrait from "../../vanessa-portrait.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero__dots">
        <DotField
          dotRadius={1.5}
          dotSpacing={18}
          bulgeStrength={40}
          glowRadius={120}
          gradientFrom="rgba(245, 138, 31, 0.35)"
          gradientTo="rgba(245, 138, 31, 0.15)"
          glowColor="#f58a1f"
        />
      </div>

      <p className="hero__intro">
        I design, build,
        <br />
        and create digital experiences
        <span className="hero__intro-underline" aria-hidden="true" />
      </p>

      <div className="hero__annotation-wrap">
        <p className="hero__annotation">let&apos;s build something great together</p>
        <svg className="hero__annotation-arrow" viewBox="0 0 60 50" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 4 C20 2, 50 10, 54 44" stroke="#f58a1f" strokeWidth="2" strokeLinecap="round" fill="none"/>
          <path d="M46 38 L54 44 L48 50" stroke="#f58a1f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
      </div>

      <h1 className="hero__name">VANESSA</h1>

      <SideCards />

      <img src={portrait} alt="Vanessa portrait" className="hero__portrait" />

      <div className="hero__role-deck">
        <RoleCardDeck />
      </div>

      <div className="hero__scroll">
        <span className="hero__scroll-text">scroll to see more</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 3v10M3 9l5 5 5-5" stroke="#666" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </section>
  );
}

export default Hero;
