import { useRef, useEffect, useMemo } from 'react';
import './ComponentTree.css';

/* ────────────────────────────────────────────────────────────
 * 1. HIERARCHY — edit this to change the tree.
 *    Just nest `children`. Layout + connectors are computed
 *    automatically, so adding/removing nodes "just works".
 * ──────────────────────────────────────────────────────────── */
const TREE = {
  id: 'portfolio', label: 'Portfolio',
  children: [
    { id: 'engineer', label: 'Engineer', children: [
      { id: 'systems',    label: 'Systems' },
      { id: 'interfaces', label: 'Interfaces' },
    ] },
    { id: 'designer', label: 'Designer', children: [
      { id: 'identity',   label: 'Identity' },
      { id: 'experience', label: 'Experience' },
    ] },
    { id: 'creator', label: 'Creator', children: [
      { id: 'story',     label: 'Story' },
      { id: 'community', label: 'Community' },
    ] },
  ],
};

/* ────────────────────────────────────────────────────────────
 * 2. LAYOUT — flatten the tree into an indented dendrogram.
 *    Tweak these to change spacing/density.
 * ──────────────────────────────────────────────────────────── */
const ROW_H   = 19;   // vertical gap between rows
const INDENT  = 16;   // horizontal indent per depth level
const BASE_X  = 10;   // left padding
const BASE_Y  = 9;    // top padding
const NODE_R  = 3.2;  // node radius

function layout(root) {
  const nodes = [];
  const links = [];
  let row = 0;

  // Depth-first walk assigns each node a row (y) and depth (x indent).
  function walk(node, depth, parent) {
    const x = BASE_X + depth * INDENT;
    const y = BASE_Y + row * ROW_H;
    row += 1;
    const self = { id: node.id, label: node.label, x, y, depth };
    nodes.push(self);
    if (parent) links.push({ parent, child: self });
    (node.children || []).forEach((c) => walk(c, depth + 1, self));
    return self;
  }
  walk(root, 0, null);

  return { nodes, links };
}

/* Build the connector path: vertical trunk from parent down to the
   child's row, then a horizontal stub into the child node. */
function connectorPath(parent, child) {
  const px = parent.x;
  const py = parent.y + NODE_R;
  const cy = child.y;
  const cx = child.x - NODE_R;
  // V down, rounded corner, H across — Figma-style elbow.
  return `M ${px} ${py} V ${cy - 5} Q ${px} ${cy} ${px + 5} ${cy} H ${cx}`;
}

const LERP = 0.08;          // parallax easing (lower = smoother/slower)
const PROX_RADIUS = 64;     // svg units within which nodes react
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function ComponentTree() {
  const rootRef   = useRef(null);   // .ctree wrapper
  const groupRef  = useRef(null);   // <g> that we parallax-shift
  const dotRefs   = useRef(new Map());
  const labelRefs = useRef(new Map());

  const { nodes, links } = useMemo(() => layout(TREE), []);

  // Total SVG height from the number of rows.
  const viewH = BASE_Y * 2 + (nodes.length - 1) * ROW_H + NODE_R * 2;
  const viewW = 150;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wrapper = rootRef.current;
    const svg     = wrapper?.querySelector('.ctree__svg');
    // Listen on the surrounding browser window so the tree reacts to
    // movement anywhere over the frame, not just directly on itself.
    const surface = wrapper?.closest('.browser-mockup') || wrapper;
    if (!wrapper || !svg || !surface) return;

    // Pointer in SVG-space; default to off-screen so idle state is clean.
    const pointer = { x: -999, y: -999, active: false };
    const parallax = { x: 0, y: 0, tx: 0, ty: 0 };

    const onMove = (e) => {
      const r = svg.getBoundingClientRect();
      const scaleX = viewW / r.width;
      const scaleY = viewH / r.height;
      pointer.x = (e.clientX - r.left) * scaleX;
      pointer.y = (e.clientY - r.top)  * scaleY;
      // Parallax target from cursor position over the whole surface.
      const sr = surface.getBoundingClientRect();
      parallax.tx = ((e.clientX - sr.left) / sr.width  - 0.5) * 8; // ±4px
      parallax.ty = ((e.clientY - sr.top)  / sr.height - 0.5) * 8;
    };
    const onEnter = () => { pointer.active = true;  wrapper.classList.add('is-active'); };
    const onLeave = () => {
      pointer.active = false;
      pointer.x = pointer.y = -999;
      parallax.tx = parallax.ty = 0;
      wrapper.classList.remove('is-active');
    };

    surface.addEventListener('pointermove', onMove);
    surface.addEventListener('pointerenter', onEnter);
    surface.addEventListener('pointerleave', onLeave);

    let raf;
    const render = (t) => {
      // Ease parallax toward target.
      parallax.x += (parallax.tx - parallax.x) * LERP;
      parallax.y += (parallax.ty - parallax.y) * LERP;
      if (groupRef.current && !reduced) {
        groupRef.current.setAttribute(
          'transform',
          `translate(${parallax.x.toFixed(2)} ${parallax.y.toFixed(2)})`
        );
      }

      // Idle ambient pulse — barely-there breathing on the orange nodes.
      const pulse = reduced ? 0 : (Math.sin(t / 1100) + 1) * 0.5 * 0.18; // 0..0.18

      nodes.forEach((n) => {
        const dot = dotRefs.current.get(n.id);
        const lbl = labelRefs.current.get(n.id);
        if (!dot) return;

        // Proximity 0..1 (0 when far / idle).
        let p = 0;
        if (pointer.active && !reduced) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          p = clamp(1 - Math.hypot(dx, dy) / PROX_RADIUS, 0, 1);
          p = p * p; // ease-in falloff
        }

        // Baseline identity color: root brightest, categories mid, leaves dim.
        const base = n.depth === 0 ? 0.85 : n.depth === 1 ? 0.4 : 0.16;
        const glow = clamp(base + p * 0.85 + pulse * (n.depth < 2 ? 1 : 0.3), 0, 1);

        // Fill: blend gray → orange by glow strength.
        const orange = `rgba(245, 138, 31, ${glow.toFixed(3)})`;
        const idleGray = 'rgba(120,120,120,0.35)';
        dot.setAttribute('fill', glow > 0.22 ? orange : idleGray);

        // Scale 1.0 → 1.08 near cursor (no bounce — pure proximity map).
        const s = (1 + p * 0.08).toFixed(3);
        dot.style.transform = `scale(${s})`;

        // Soft glow only when genuinely near the cursor.
        dot.style.filter = p > 0.05
          ? `drop-shadow(0 0 ${(p * 5).toFixed(1)}px rgba(245,138,31,${(p * 0.7).toFixed(2)}))`
          : 'none';

        // Label brightens slightly with proximity.
        if (lbl && n.depth !== 0) {
          lbl.style.fill = `rgba(255,255,255,${(0.28 + p * 0.4).toFixed(3)})`;
        }
      });

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      surface.removeEventListener('pointermove', onMove);
      surface.removeEventListener('pointerenter', onEnter);
      surface.removeEventListener('pointerleave', onLeave);
    };
  }, [nodes, viewH]);

  return (
    <div ref={rootRef} className="ctree" aria-hidden="true">
      <svg className="ctree__svg" viewBox={`0 0 ${viewW} ${viewH}`} fill="none">
        <g ref={groupRef}>
          {/* Connector lines */}
          {links.map(({ parent, child }) => (
            <path
              key={`${parent.id}-${child.id}`}
              className="ctree__line ctree__line--flow"
              d={connectorPath(parent, child)}
            />
          ))}

          {/* Nodes + labels */}
          {nodes.map((n) => (
            <g key={n.id} className="ctree__node">
              <circle
                ref={(el) => el && dotRefs.current.set(n.id, el)}
                className="ctree__node-dot"
                cx={n.x}
                cy={n.y}
                r={NODE_R}
                fill="rgba(120,120,120,0.35)"
              />
              <text
                ref={(el) => el && labelRefs.current.set(n.id, el)}
                className={`ctree__label${n.depth === 0 ? ' ctree__label--root' : ''}`}
                x={n.x + NODE_R + 5}
                y={n.y + 2.2}
              >
                {n.label}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

export default ComponentTree;
