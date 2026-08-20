import { PROFESSIONAL_CV_PATH } from "../professional-contact";

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="motion-field" aria-hidden="true">
        <span className="motion-path motion-path--one" />
        <span className="motion-path motion-path--two" />
        <span className="motion-point motion-point--one" />
        <span className="motion-point motion-point--two" />
      </div>

      <div className="hero-shell">
        <div className="hero-index reveal reveal--one">
          <span>01</span>
          <p>Kinesiología y Fisiatría</p>
        </div>

        <div className="hero-stage">
          <h1 id="hero-title" className="hero-title" aria-label="Fernando Augusto Zárate">
            <span className="name name--first reveal reveal--two">Fernando</span>
            <span className="name-middle reveal reveal--three">Augusto</span>
            <span className="name name--last reveal reveal--four">Zárate</span>
          </h1>

          <div className="portrait-composition reveal reveal--three">
            <div
              className="portrait-placeholder"
              role="img"
              aria-label="Espacio preparado para el retrato profesional de Fernando Zárate"
            >
              <span className="portrait-axis" aria-hidden="true" />
              <span className="portrait-monogram" aria-hidden="true">FZ</span>
              <span className="portrait-caption">Retrato profesional</span>
            </div>
            <span className="body-arc body-arc--one" aria-hidden="true" />
            <span className="body-arc body-arc--two" aria-hidden="true" />
            <span className="portrait-sequence" aria-hidden="true">01 · 02 · 03</span>
          </div>
        </div>

        <div className="professional-note reveal reveal--five">
          <span className="note-rule" aria-hidden="true" />
          <p>Lic. en Kinesiología<br />y Fisiatría</p>
          <strong>M.P. 915</strong>
        </div>

        <div className="focus-note reveal reveal--five">
          <span>Formación</span>
          <p>Kinesiología<br />Deportiva</p>
        </div>

        <p className="hero-description reveal reveal--five">
          Atención kinesiológica en consultorios y a domicilio.
        </p>

        <div className="hero-actions reveal reveal--five">
          <a className="action action--primary" href="#contacto">
            <span>Solicitar<br />turno</span>
            <i aria-hidden="true">↗</i>
          </a>
          <a className="action action--secondary" href="#experiencia">
            Conocer mi experiencia <span aria-hidden="true">→</span>
          </a>
          {PROFESSIONAL_CV_PATH && (
            <a className="action action--cv" href={PROFESSIONAL_CV_PATH} download>
              Descargar CV <span aria-hidden="true">↓</span>
            </a>
          )}
        </div>

        <div className="movement-legend reveal reveal--five" aria-label="Conceptos de marca">
          <span>Movimiento</span><i aria-hidden="true" />
          <span>Recuperación</span><i aria-hidden="true" />
          <span>Precisión</span>
        </div>
      </div>
    </section>
  );
}
