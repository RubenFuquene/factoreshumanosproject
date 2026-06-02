function HomePage() {
  return (
    <>
      <section className="hero" aria-label="Hero">
        <h1 className="hero__title">Human Factors Lab</h1>
        <p className="hero__subtitle">Interaccion humano-maquina aplicada a videojuegos</p>
        <div className="hero__buttons">
          <a href="#" className="btn btn--cyan">
            Explorar conceptos
          </a>
          <a href="#" className="btn btn--outline-cyan">
            Ir al laboratorio
          </a>
        </div>
      </section>

      <section className="section" id="conceptos" aria-labelledby="conceptos-title">
        <h2 className="section__title" id="conceptos-title">
          Conceptos Clave
        </h2>
        <div className="card-grid">
          <article className="card card--cyan">
            <div className="card__icon card__icon--cyan" aria-hidden="true"></div>
            <h3 className="card__title">Ley de Fitts</h3>
            <p className="card__desc">
              El tiempo para alcanzar un objetivo depende de su tamano y distancia.
            </p>
            <a href="#" className="card__btn card__btn--cyan">
              Explorar
            </a>
          </article>

          <article className="card card--cyan">
            <div className="card__icon card__icon--cyan" aria-hidden="true"></div>
            <h3 className="card__title">Ley de Hick</h3>
            <p className="card__desc">
              El tiempo para alcanzar un objetivo depende de su tamano y distancia.
            </p>
            <a href="#" className="card__btn card__btn--cyan">
              Explorar
            </a>
          </article>

          <article className="card card--cyan">
            <div className="card__icon card__icon--cyan" aria-hidden="true"></div>
            <h3 className="card__title">Reglas de Murch</h3>
            <p className="card__desc">
              El tiempo para alcanzar un objetivo depende de su tamano y distancia.
            </p>
            <a href="#" className="card__btn card__btn--cyan">
              Explorar
            </a>
          </article>

          <article className="card card--cyan">
            <div className="card__icon card__icon--cyan" aria-hidden="true"></div>
            <h3 className="card__title">Teoria del color</h3>
            <p className="card__desc">
              El tiempo para alcanzar un objetivo depende de su tamano y distancia.
            </p>
            <a href="#" className="card__btn card__btn--cyan">
              Explorar
            </a>
          </article>
        </div>
      </section>

      <section className="section" id="laboratorio" aria-labelledby="laboratorio-title">
        <h2 className="section__title" id="laboratorio-title">
          Laboratorio
        </h2>
        <div className="card-grid">
          <article className="card card--magenta">
            <div className="card__icon card__icon--magenta" aria-hidden="true"></div>
            <h3 className="card__title">Test de Fitts</h3>
            <p className="card__desc">
              El tiempo para alcanzar un objetivo depende de su tamano y distancia.
            </p>
            <a href="#" className="card__btn card__btn--magenta">
              Explorar
            </a>
          </article>

          <article className="card card--magenta">
            <div className="card__icon card__icon--magenta" aria-hidden="true"></div>
            <h3 className="card__title">Test de Hick</h3>
            <p className="card__desc">
              El tiempo para alcanzar un objetivo depende de su tamano y distancia.
            </p>
            <a href="#" className="card__btn card__btn--magenta">
              Explorar
            </a>
          </article>

          <article className="card card--magenta">
            <div className="card__icon card__icon--magenta" aria-hidden="true"></div>
            <h3 className="card__title">Simulador de contraste</h3>
            <p className="card__desc">
              El tiempo para alcanzar un objetivo depende de su tamano y distancia.
            </p>
            <a href="#" className="card__btn card__btn--magenta">
              Explorar
            </a>
          </article>
        </div>
      </section>

      <section className="section" id="analisis" aria-labelledby="analisis-title">
        <h2 className="section__title" id="analisis-title">
          Analisis
        </h2>
        <div className="card-grid">
          <article className="card card--warning">
            <div className="card__icon card__icon--warning" aria-hidden="true"></div>
            <h3 className="card__title card__title--wrap">HUD de shooter sobrecargado</h3>
            <p className="card__desc">
              El tiempo para alcanzar un objetivo depende de su tamano y distancia.
            </p>
            <a href="#" className="card__btn card__btn--warning">
              Explorar
            </a>
          </article>

          <article className="card card--warning">
            <div className="card__icon card__icon--warning" aria-hidden="true"></div>
            <h3 className="card__title card__title--wrap">Menu con demasiadas opciones</h3>
            <p className="card__desc">
              El tiempo para alcanzar un objetivo depende de su tamano y distancia.
            </p>
            <a href="#" className="card__btn card__btn--warning">
              Explorar
            </a>
          </article>

          <article className="card card--warning">
            <div className="card__icon card__icon--warning" aria-hidden="true"></div>
            <h3 className="card__title card__title--wrap">Contraste insuficiente en UI</h3>
            <p className="card__desc">
              El tiempo para alcanzar un objetivo depende de su tamano y distancia.
            </p>
            <a href="#" className="card__btn card__btn--warning">
              Explorar
            </a>
          </article>

          <article className="card card--warning">
            <div className="card__icon card__icon--warning" aria-hidden="true"></div>
            <h3 className="card__title card__title--wrap">Problemas de seleccion</h3>
            <p className="card__desc">(Fitts mal aplicado)</p>
            <a href="#" className="card__btn card__btn--warning">
              Explorar
            </a>
          </article>
        </div>
      </section>

      <section className="section" id="accesibilidad" aria-labelledby="accesibilidad-title">
        <h2 className="section__title" id="accesibilidad-title">
          Accesibilidad
        </h2>
        <div className="card-grid">
          <article className="card card--magenta">
            <div className="card__icon card__icon--magenta" aria-hidden="true"></div>
            <h3 className="card__title">Test de Fitts</h3>
            <p className="card__desc">
              El tiempo para alcanzar un objetivo depende de su tamano y distancia.
            </p>
            <a href="#" className="card__btn card__btn--magenta">
              Explorar
            </a>
          </article>

          <article className="card card--magenta">
            <div className="card__icon card__icon--magenta" aria-hidden="true"></div>
            <h3 className="card__title">Test de Hick</h3>
            <p className="card__desc">
              El tiempo para alcanzar un objetivo depende de su tamano y distancia.
            </p>
            <a href="#" className="card__btn card__btn--magenta">
              Explorar
            </a>
          </article>

          <article className="card card--magenta">
            <div className="card__icon card__icon--magenta" aria-hidden="true"></div>
            <h3 className="card__title">Simulador de contraste</h3>
            <p className="card__desc">
              El tiempo para alcanzar un objetivo depende de su tamano y distancia.
            </p>
            <a href="#" className="card__btn card__btn--magenta">
              Explorar
            </a>
          </article>
        </div>
      </section>
    </>
  );
}

export default HomePage;
