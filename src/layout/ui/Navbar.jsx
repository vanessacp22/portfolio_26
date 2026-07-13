const links = [
  { label: "about", href: "#abt" },
  { label: "portfolio", href: "#work" },
  { label: "process", href: "#reader" },
  { label: "contact", href: "#continue" },
];

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <span className="navbar__logo">Vp</span>
        <span className="navbar__label">design engineer &amp; creator</span>
      </div>
      <div className="navbar__right">
        <div className="navbar__links">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="nav-link">
              // {link.label}
            </a>
          ))}
        </div>
        <span className="navbar__status" aria-hidden="true" />
      </div>
    </nav>
  );
}

export default Navbar;
