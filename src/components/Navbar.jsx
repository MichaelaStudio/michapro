import { useState } from "react";

function Navbar({ links }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="page-header">
      <nav className="navbar">
        <a className="brand" href="#home">
          MASR
        </a>

        <button className="mobile-menu" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation menu">
          <span />
        </button>

        <div className={`nav-links ${open ? "open" : ""}`}>
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
