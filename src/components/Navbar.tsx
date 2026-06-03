import { useState } from 'react';

const navItems = [
  { href: '/#inicio', label: 'Inicio' },
  { href: '/#conceptos', label: 'Conceptos' },
  { href: '/#laboratorio', label: 'Laboratorio' },
  { href: '/#analisis', label: 'Analisis' },
  { href: '/#accesibilidad', label: 'Accesibilidad' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen((currentValue) => !currentValue);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header>
      <nav className="navbar" aria-label="Navegacion principal">
        <p className="navbar__brand">HF LAB</p>

        <div className="navbar__nav" role="list">
          {navItems.map((item) => (
            <a key={item.href} className="navbar__nav-link" href={item.href} role="listitem">
              {item.label}
            </a>
          ))}
        </div>

        <button
          className="navbar__hamburger"
          id="hamburger-btn"
          aria-controls="mobile-menu"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Cerrar menu de navegacion' : 'Abrir menu de navegacion'}
          onClick={toggleMenu}
          type="button"
        >
          <span className="navbar__hamburger-line"></span>
          <span className="navbar__hamburger-line"></span>
          <span className="navbar__hamburger-line"></span>
        </button>
      </nav>

      <div className={`navbar__mobile-menu${isOpen ? ' is-open' : ''}`} id="mobile-menu" role="list">
        {navItems.map((item) => (
          <a
            key={item.href}
            className="navbar__mobile-link"
            href={item.href}
            role="listitem"
            onClick={closeMenu}
          >
            {item.label}
          </a>
        ))}
      </div>
    </header>
  );
}

export default Navbar;
