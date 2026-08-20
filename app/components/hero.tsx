export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-orbit hero-orbit--outer" aria-hidden="true" />
      <div className="hero-orbit hero-orbit--inner" aria-hidden="true" />

      <div className="hero-shell">
        <div className="hero-kicker reveal reveal--one">
          <span aria-hidden="true">01</span>
          <p>Kinesiología y Fisiatría</p>
        </div>

        <h1 id="hero-title" className="hero-title" aria-label="Fernando Augusto Zárate">
          <span className="title-line reveal reveal--two">Fernando</span>
          <span className="title-line title-line--offset reveal reveal--three">Augusto Zárate</span>
        </h1>

        <div className="portrait-stage reveal reveal--four" aria-label="Espacio preparado para el retrato profesional de Fernando Zárate">
          <div className="portrait-placeholder">
            <span className="portrait-monogram" aria-hidden="true">FZ</span>
            <span className="portrait-caption">Retrato profesional</span>
          </div>
          <span className="portrait-ring" aria-hidden="true" />
          <p className="portrait-note"><span /> Movimiento · Recuperación</p>
        </div>

        <div className="hero-content reveal reveal--five">
          <div className="credentials">
            <p>Lic. en Kinesiología y Fisiatría</p>
            <span>M.P. 915</span>
          </div>
          <p className="hero-description">
            Atención kinesiológica en consultorios y a domicilio, respaldada por
            formación en <strong>Kinesiología Deportiva</strong>.
          </p>
          <div className="hero-actions">
            <a className="button button--primary" href="#contacto">
              Solicitar turno <span aria-hidden="true">↗</span>
            </a>
            <a className="button button--secondary" href="#experiencia">
              Conocer mi experiencia
            </a>
          </div>
        </div>

        <div className="hero-aside reveal reveal--five" aria-label="Enfoque profesional">
          <span className="aside-line" aria-hidden="true" />
          <p>Salud</p><p>Movimiento</p><p>Confianza</p>
        </div>

        <a className="scroll-cue reveal reveal--five" href="#experiencia" aria-label="Ir a experiencia">
          <span aria-hidden="true" /> Explorar
        </a>
      </div>
    </section>
  );
}
