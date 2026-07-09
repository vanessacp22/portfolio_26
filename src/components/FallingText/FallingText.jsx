import { useRef, useState, useEffect } from 'react';
import Matter from 'matter-js';
import './FallingText.css';

function FallingText({
  text = '',
  highlightWords = [],
  highlightClass = 'highlighted',
  trigger = 'hover',
  backgroundColor = 'transparent',
  wireframes = false,
  gravity = 1,
  mouseConstraintStiffness = 0.2,
  fontSize = '1rem',
}) {
  const containerRef      = useRef(null);
  const textRef           = useRef(null);
  const canvasContainerRef= useRef(null);
  const [effectStarted, setEffectStarted] = useState(false);

  // Build word spans
  useEffect(() => {
    if (!textRef.current) return;
    textRef.current.innerHTML = text
      .split(' ')
      .map(word => {
        const hi = highlightWords.some(hw => word.startsWith(hw));
        return `<span class="word ${hi ? highlightClass : ''}">${word}</span>`;
      })
      .join(' ');
  }, [text, highlightWords, highlightClass]);

  // Scroll trigger
  useEffect(() => {
    if (trigger === 'auto') { setEffectStarted(true); return; }
    if (trigger === 'scroll' && containerRef.current) {
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) { setEffectStarted(true); obs.disconnect(); } },
        { threshold: 0.1 }
      );
      obs.observe(containerRef.current);
      return () => obs.disconnect();
    }
  }, [trigger]);

  // Physics
  useEffect(() => {
    if (!effectStarted) return;
    const { Engine, Render, World, Bodies, Runner, Mouse, MouseConstraint } = Matter;

    let engine, render, runner, loopId;

    // Wait one frame so layout is complete before measuring
    const rafId = requestAnimationFrame(() => {
      if (!containerRef.current || !canvasContainerRef.current || !textRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const width  = containerRect.width;
      const height = containerRect.height;
      if (width <= 0 || height <= 0) return;

      engine = Engine.create();
      engine.world.gravity.y = gravity;

      render = Render.create({
        element: canvasContainerRef.current,
        engine,
        options: { width, height, background: backgroundColor, wireframes },
      });

      const wall = { isStatic: true, render: { fillStyle: 'transparent' } };
      World.add(engine.world, [
        Bodies.rectangle(width / 2, height + 25, width, 50, wall),
        Bodies.rectangle(-25,        height / 2, 50,    height, wall),
        Bodies.rectangle(width + 25, height / 2, 50,    height, wall),
        Bodies.rectangle(width / 2, -25,         width, 50,    wall),
      ]);

      const wordBodies = Array.from(textRef.current.querySelectorAll('.word')).map(elem => {
        const r = elem.getBoundingClientRect();
        const x = r.left - containerRect.left + r.width  / 2;
        const y = r.top  - containerRect.top  + r.height / 2;
        const body = Bodies.rectangle(x, y, r.width, r.height, {
          render: { fillStyle: 'transparent' },
          restitution: 0.3,
          frictionAir: 0.04,
          friction: 0.5,
        });
        Matter.Body.setVelocity(body, { x: (Math.random() - 0.5) * 0.6, y: 0 });
        elem.style.position = 'absolute';
        return { elem, body };
      });

      World.add(engine.world, wordBodies.map(w => w.body));

      const mouse = Mouse.create(containerRef.current);
      const mc = MouseConstraint.create(engine, {
        mouse,
        constraint: { stiffness: mouseConstraintStiffness, render: { visible: false } },
      });
      World.add(engine.world, mc);
      render.mouse = mouse;

      runner = Runner.create();
      Runner.run(runner, engine);
      Render.run(render);

      const tick = () => {
        wordBodies.forEach(({ body, elem }) => {
          elem.style.left      = `${body.position.x}px`;
          elem.style.top       = `${body.position.y}px`;
          elem.style.transform = `translate(-50%,-50%) rotate(${body.angle}rad)`;
        });
        loopId = requestAnimationFrame(tick);
      };
      tick();
    });

    return () => {
      cancelAnimationFrame(rafId);
      if (loopId) cancelAnimationFrame(loopId);
      if (render)  Render.stop(render);
      if (runner)  Runner.stop(runner);
      if (render?.canvas && canvasContainerRef.current) {
        try { canvasContainerRef.current.removeChild(render.canvas); } catch (_) {}
      }
      if (engine) { World.clear(engine.world, false); Engine.clear(engine); }

      // Fade out, then restore inline flow
      if (textRef.current) {
        const spans = Array.from(textRef.current.querySelectorAll('.word'));
        spans.forEach(el => {
          el.style.transition = 'opacity 0.4s ease';
          el.style.opacity = '0';
        });
        setTimeout(() => {
          spans.forEach(el => {
            el.style.position  = '';
            el.style.left      = '';
            el.style.top       = '';
            el.style.transform = '';
            el.style.opacity   = '';
            el.style.transition= '';
          });
        }, 420);
      }
    };
  }, [effectStarted, gravity, wireframes, backgroundColor, mouseConstraintStiffness]);

  const handleTrigger = () => {
    if (!effectStarted && (trigger === 'click' || trigger === 'hover')) {
      setTimeout(() => {
        setEffectStarted(true);
        setTimeout(() => setEffectStarted(false), 5000);
      }, 1000);
    }
  };

  return (
    <div
      ref={containerRef}
      className="falling-text-container"
      onClick={trigger === 'click' ? handleTrigger : undefined}
      onMouseEnter={trigger === 'hover' ? handleTrigger : undefined}
    >
      <div ref={textRef} className="falling-text-target" style={{ fontSize, lineHeight: 1.5 }} />
      <div ref={canvasContainerRef} className="falling-text-canvas" />
    </div>
  );
}

export default FallingText;
