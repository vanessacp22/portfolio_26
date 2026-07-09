const links = ["abt", "portfolio", "process", "contact"];

function Navbar() {
  return (
    <nav className="navbar">
      <span className="navbar__label">design engineer &amp; creator</span>
      <div className="navbar__links">
        {links.map((link) => (
          <a key={link} href={`#${link}`} className="nav-link">
            // {link}
          </a>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
