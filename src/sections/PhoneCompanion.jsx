import './PhoneCompanion.css';

/* ────────────────────────────────────────────────────────────
 * PhoneCompanion — the screen inside the floating iPhone mockup.
 *
 * Not a portfolio page; a quiet, editorial "companion app" for the
 * work. Typography carries the hierarchy, orange is rationed, and
 * every nav item is a premium, individually-clickable list row.
 *
 * Each row carries a `preview` string and accepts an optional
 * `onPreview(previewOrNull)` callback so a hover-preview surface can
 * be layered in later without restructuring anything.
 * ──────────────────────────────────────────────────────────── */

/* — Minimalist line icons (currentColor, inherit row state) — */
const IconWork = (p) => (
  <svg viewBox="0 0 16 16" {...p}>
    <rect x="2.3" y="5" width="11.4" height="8" rx="1.6" />
    <path d="M6 5V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1" />
    <path d="M2.3 8.4h11.4" />
  </svg>
);
const IconYouTube = (p) => (
  <svg viewBox="0 0 16 16" {...p}>
    <rect x="2" y="4" width="12" height="8" rx="2.2" />
    <path d="M7 6.4 10.2 8 7 9.6Z" />
  </svg>
);
const IconInstagram = (p) => (
  <svg viewBox="0 0 16 16" {...p}>
    <rect x="3" y="3" width="10" height="10" rx="3" />
    <circle cx="8" cy="8" r="2.5" />
    <circle cx="11" cy="5" r="0.55" fill="currentColor" stroke="none" />
  </svg>
);
const IconLinkedIn = (p) => (
  <svg viewBox="0 0 16 16" {...p}>
    <rect x="2.5" y="2.5" width="11" height="11" rx="2.6" />
    <circle cx="5" cy="5.4" r="0.7" fill="currentColor" stroke="none" />
    <path d="M5 7.4V11" />
    <path d="M7.4 11V7.6m0 1.1c.2-1 3.1-1.2 3.1.9V11" />
  </svg>
);
const IconPilates = (p) => (
  <svg viewBox="0 0 16 16" {...p}>
    <circle cx="8" cy="4.1" r="1.5" />
    <path d="M8 6C5.6 6 3.6 9 3.6 12h8.8C12.4 9 10.4 6 8 6Z" />
  </svg>
);
const Chevron = (p) => (
  <svg viewBox="0 0 8 12" {...p}>
    <path d="M1.5 1 6.5 6 1.5 11" />
  </svg>
);

const NAV_ITEMS = [
  {
    key: 'work',
    title: 'Work',
    desc: 'Engineering & design',
    href: '#work',
    preview: 'Selected engineering projects',
    Icon: IconWork,
  },
  {
    key: 'youtube',
    title: 'YouTube',
    desc: 'Building in public',
    href: 'https://www.youtube.com/@nessythefinessyyy',
    external: true,
    preview: 'Latest video',
    Icon: IconYouTube,
  },
  {
    key: 'instagram',
    title: 'Instagram',
    desc: 'Behind the scenes',
    href: 'https://www.instagram.com/nessythefinessy/',
    external: true,
    preview: 'Creative work',
    Icon: IconInstagram,
  },
  {
    key: 'linkedin',
    title: 'LinkedIn',
    desc: 'Notes & writing',
    href: 'https://www.linkedin.com/in/vanessa-perez-754375227/',
    external: true,
    preview: 'Professional writing',
    Icon: IconLinkedIn,
  },
  {
    key: 'pilates',
    title: 'Book a Pilates Class',
    desc: 'Mindbody',
    href: 'https://www.mindbodyonline.com/explore/fitness/instructors/vanessa-p-d05fb5eb',
    external: true,
    preview: 'Booking experience',
    Icon: IconPilates,
  },
];

const FOCUS = ['React', 'UX/UI', 'Systems Design'];

function NavRow({ title, desc, href, external, preview, Icon, onPreview }) {
  return (
    <a
      className="pc__row"
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : null)}
      data-preview={preview}
      onMouseEnter={() => onPreview?.(preview)}
      onMouseLeave={() => onPreview?.(null)}
      onFocus={() => onPreview?.(preview)}
      onBlur={() => onPreview?.(null)}
    >
      <span className="pc__row-icon" aria-hidden="true">
        <Icon className="pc__icon-svg" />
      </span>
      <span className="pc__row-body">
        <span className="pc__row-title">{title}</span>
        {desc && <span className="pc__row-desc">{desc}</span>}
      </span>
      <Chevron className="pc__row-chev" aria-hidden="true" />
    </a>
  );
}

function PhoneCompanion({ onPreview }) {
  return (
    <div className="pc">
      {/* iOS status bar */}
      <div className="pmock__status">
        <span className="pmock__time">9:41</span>
        <div className="pmock__status-icons">
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
            <rect x="0" y="4" width="2.5" height="6" rx="0.5" fill="#fff" opacity="0.4" />
            <rect x="3.5" y="3" width="2.5" height="7" rx="0.5" fill="#fff" opacity="0.6" />
            <rect x="7" y="1.5" width="2.5" height="8.5" rx="0.5" fill="#fff" opacity="0.8" />
            <rect x="10.5" y="0" width="2.5" height="10" rx="0.5" fill="#fff" />
          </svg>
          <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
            <path d="M6 1.5C8.5 1.5 10.7 2.6 12 4.3L10.5 5.8C9.6 4.5 7.9 3.5 6 3.5C4.1 3.5 2.4 4.5 1.5 5.8L0 4.3C1.3 2.6 3.5 1.5 6 1.5Z" fill="#fff" opacity="0.6" />
            <path d="M6 4.5C7.7 4.5 9.2 5.3 10.1 6.5L8.6 8C8 7.1 7.1 6.5 6 6.5C4.9 6.5 4 7.1 3.4 8L1.9 6.5C2.8 5.3 4.3 4.5 6 4.5Z" fill="#fff" opacity="0.8" />
            <circle cx="6" cy="9" r="1" fill="#fff" />
          </svg>
          <div className="pmock__battery">
            <div className="pmock__battery-fill" />
          </div>
        </div>
      </div>

      {/* Top bar — logo + minimal menu */}
      <div className="pc__topbar">
        <span className="pc__logo">VP</span>
        <span className="pc__menu" aria-hidden="true">
          <span />
          <span />
        </span>
      </div>

      {/* Identity */}
      <header className="pc__header">
        <h3 className="pc__name">Vanessa Perez</h3>
        <p className="pc__roles">Software Engineer · Designer · Creator</p>
        <p className="pc__mission">
          Building thoughtful digital experiences across disciplines.
        </p>
      </header>

      <div className="pc__divider" />

      {/* Navigation — premium, individually-clickable rows */}
      <nav className="pc__nav" aria-label="Explore">
        {NAV_ITEMS.map((item) => (
          <NavRow key={item.key} {...item} onPreview={onPreview} />
        ))}
      </nav>

      <div className="pc__divider" />

      {/* Current focus */}
      <div className="pc__focus">
        <span className="pc__focus-label">Current Focus</span>
        <div className="pc__focus-list">
          {FOCUS.map((f, i) => (
            <span key={f} className="pc__focus-item">
              {f}
              {i < FOCUS.length - 1 && <span className="pc__focus-dot">·</span>}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PhoneCompanion;
