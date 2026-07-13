import { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import FallingText from '../components/FallingText/FallingText';
import BrowserMockup from './BrowserMockup';
import ComponentTree from '../components/ComponentTree/ComponentTree';
import ScrollVelocity from '../components/ScrollVelocity/ScrollVelocity';
import FocusReader from './FocusReader';
import PhoneCompanion from './PhoneCompanion';

const EASE = [0.22, 1, 0.36, 1];

function About() {
  // Focus Mode — the yellow browser button toggles a calmer reading layout.
  // State is local; the browser frame stays mounted, only the interior swaps.
  const [focus, setFocus] = useState(false);
  const toggleFocus = () => setFocus((f) => !f);

  return (
    <MotionConfig reducedMotion="user">
    <section className={`about${focus ? ' about--focus' : ''}`} id="abt">

      {/* Ambient environmental typography — fades into the background in
          focus mode so nothing competes with the reading experience. */}
      <ScrollVelocity
        rows={[
          ['ENGINEERING', 'DESIGN', 'UX'],
          ['SYSTEMS', 'INTERACTION', 'MOTION'],
          ['FRONTEND', 'CREATIVITY', 'INTERFACE', 'PRODUCT'],
        ]}
        velocity={45}
        tabletMaxRows={2}
        dimmed={focus}
      />

      {/* Browser mockup — frame stays mounted; the yellow dot toggles focus */}
      <BrowserMockup focus={focus} onToggleFocus={toggleFocus}>
        <div className="browser-mockup__screen">
          <AnimatePresence mode="wait" initial={false}>
            {focus ? (
              <FocusReader key="focus" />
            ) : (
              <motion.div
                key="landing"
                className="browser-mockup__landing"
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: 6, transition: { duration: 0.28, ease: EASE } }}
              >
                {/* Ambient component-tree visualization — upper-right quadrant */}
                <ComponentTree />

                {/* Static header — lives outside FallingText */}
                <div className="browser-mockup__header">
                  <span className="about__label">// abt</span>
                  <h2 className="about__heading">
                    Building at the<br />intersection of<br />design and code.
                  </h2>
                </div>

                {/* FallingText play area */}
                <div className="browser-mockup__ft-area">
                  <FallingText
                    text="I design build and create digital experiences from brand identity and UI design to production ready React apps and content that connects with people"
                    highlightWords={["design", "build", "create", "React", "digital", "UI"]}
                    highlightClass="highlighted"
                    trigger="hover"
                    backgroundColor="transparent"
                    wireframes={false}
                    gravity={0.6}
                    fontSize="1rem"
                    mouseConstraintStiffness={0.9}
                  />
                </div>

                {/* Stats — static anchor at bottom */}
                <div className="about__stats">
                  <div className="about__stat">
                    <span className="about__stat-number">12</span>
                    <span className="about__stat-label">Months experience</span>
                  </div>
                  <div className="about__stat">
                    <span className="about__stat-number">10+</span>
                    <span className="about__stat-label">Projects shipped</span>
                  </div>
                  <div className="about__stat">
                    <span className="about__stat-number">∞</span>
                    <span className="about__stat-label">Ideas in queue</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </BrowserMockup>

      {/* iPhone mockup — softly slides + fades away in focus mode */}
      <div className={`phone-mockup${focus ? ' phone-mockup--hidden' : ''}`}>
        {/* Signifier — invites exploration of the interactive companion app */}
        <span className="phone-signifier" aria-hidden="true">
          <span className="phone-signifier__note">psst — it&apos;s interactive</span>
          <svg className="phone-signifier__arrow" viewBox="0 0 64 60" fill="none">
            <path d="M6 6 C 2 26, 8 44, 34 52" stroke="#f58a1f" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M26 47 L34 52 L31 43" stroke="#f58a1f" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="phone-mockup__pulse" aria-hidden="true" />

        {/* Side hardware buttons */}
        <span className="phone-mockup__btn phone-mockup__btn--mute" />
        <span className="phone-mockup__btn phone-mockup__btn--vol-up" />
        <span className="phone-mockup__btn phone-mockup__btn--vol-down" />
        <span className="phone-mockup__btn phone-mockup__btn--power" />

        <div className="phone-mockup__island" />
        <div className="phone-mockup__screen">
          <PhoneCompanion />
        </div>
      </div>

    </section>
    </MotionConfig>
  );
}

export default About;
