export function Education() {
  return (
    <section className="education" id="formacion" aria-labelledby="education-title">
      <div className="section-shell education-shell">
        <header className="section-heading section-heading--light">
          <p><span>03</span> Formación profesional</p>
          <h2 id="education-title">Formación que acompaña la evolución.</h2>
        </header>

        <div className="education-path">
          <article className="education-step education-step--degree">
            <div className="education-marker"><span>01</span></div>
            <p className="education-meta">Título de grado · 2023</p>
            <h3>Licenciatura en<br />Kinesiología y Fisiatría</h3>
          </article>

          <div className="path-line" aria-hidden="true"><span /></div>

          <article className="education-step education-step--sports">
            <div className="education-marker"><span>02</span></div>
            <p className="education-meta">Formación diferencial · UNNE Corrientes</p>
            <h3>Diplomatura Superior en<br /><strong>Kinesiología Deportiva</strong></h3>
            <span className="sports-orbit" aria-hidden="true" />
          </article>
        </div>
      </div>
    </section>
  );
}
