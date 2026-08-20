import { ATTENTION_HOURS, CURRENT_OFFICE } from "../professional-contact";

const experience = [
  "Consultorio kinésico Kine Kids · Resistencia",
  "Consultorio privado Kine Centro · Puerto Vilelas",
  "Kinesiología domiciliaria · La Leonesa, Las Palmas, Resistencia y Puerto Vilelas",
  "Masajes descontracturantes y relajantes a domicilio",
  "U.E.G.P. N.º 201 Casa Grande · Fontana",
  "CIRK · Centro Integral de Rehabilitación Kinésica · Barranqueras",
];

export function AboutFernando() {
  return (
    <section className="about section-shell" id="sobre-mi" aria-labelledby="about-title">
      <header className="section-heading">
        <p><span>02</span> Sobre Fernando</p>
        <h2 id="about-title">Una trayectoria construida en movimiento.</h2>
      </header>

      <div className="about-composition">
        <div className="graduate-year" aria-label="Graduado en 2023">
          <span>Graduación</span>
          <strong>20<br />23</strong>
        </div>

        <div className="about-intro">
          <p className="about-lead">
            Fernando Augusto Zárate es Licenciado en Kinesiología y Fisiatría,
            con matrícula profesional <strong>M.P. 915</strong>.
          </p>
          <p>
            Se graduó en 2023 y continuó su formación con una Diplomatura
            Superior en Kinesiología Deportiva en UNNE Corrientes.
          </p>
        </div>

        <div className="about-signal" aria-hidden="true">
          <span /><span /><span />
        </div>
      </div>

      <div className="career" id="experiencia">
        <div className="career-intro">
          <p className="micro-label">Recorrido profesional</p>
          <h3>Consultorio, instituciones y atención domiciliaria.</h3>
        </div>
        <ol className="career-list">
          {experience.map((item, index) => (
            <li key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
        <article className="current-role" aria-label="Actividad profesional actual">
          <p><span aria-hidden="true" /> Actualidad</p>
          <div className="current-role-heading">
            <h4>Policonsultorios<br /><strong>{CURRENT_OFFICE.name}</strong></h4>
            <address>{CURRENT_OFFICE.address}</address>
          </div>
          <div className="current-role-schedule">
            <p>Horarios de atención</p>
            <ul>
              {ATTENTION_HOURS.map(({ day, hours }) => (
                <li key={day}>
                  <span>{day}</span>
                  <strong>{hours}</strong>
                </li>
              ))}
            </ul>
          </div>
          <a className="current-role-cta" href="#contacto">Solicitar turno <span aria-hidden="true">↘</span></a>
        </article>
      </div>
    </section>
  );
}
