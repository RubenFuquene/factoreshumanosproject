function Navbar() {
  return (
    <header>
      <nav className="navbar" aria-label="Navegacion principal">
        <p className="navbar__brand">HF LAB</p>

        <div className="navbar__nav" role="list">
          <button className="navbar__nav-link" role="listitem" type="button">
            Conceptos
          </button>
          <button className="navbar__nav-link" role="listitem" type="button">
            Laboratorio
          </button>
          <button className="navbar__nav-link" role="listitem" type="button">
            Analisis
          </button>
          <button className="navbar__nav-link" role="listitem" type="button">
            Accesibilidad
          </button>
        </div>

        <button
          className="navbar__hamburger"
          id="hamburger-btn"
          aria-controls="mobile-menu"
          aria-expanded="false"
          aria-label="Abrir menu de navegacion"
          type="button"
        >
          <span className="navbar__hamburger-line"></span>
          <span className="navbar__hamburger-line"></span>
          <span className="navbar__hamburger-line"></span>
        </button>
      </nav>

      <div className="navbar__mobile-menu" id="mobile-menu" role="list">
        <button className="navbar__mobile-link" role="listitem" type="button">
          Conceptos
        </button>
        <button className="navbar__mobile-link" role="listitem" type="button">
          Laboratorio
        </button>
        <button className="navbar__mobile-link" role="listitem" type="button">
          Analisis
        </button>
        <button className="navbar__mobile-link" role="listitem" type="button">
          Accesibilidad
        </button>
      </div>
    </header>
  );
}

export default Navbar;
