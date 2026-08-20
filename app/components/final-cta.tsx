export function FinalCta() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <div className="final-motion" aria-hidden="true"><span /><span /></div>
      <div className="section-shell final-cta-shell">
        <p className="micro-label">Un próximo paso</p>
        <h2 id="final-cta-title">¿Necesitás atención<br />kinesiológica?</h2>
        <p>Podés preparar una consulta para solicitar un turno con Fernando.</p>
        <a href="#contacto">Solicitar turno <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
