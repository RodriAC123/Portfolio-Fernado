const palette = [
  { name: "Deep Navy", hex: "#12304A", className: "swatch--navy" },
  { name: "Aqua", hex: "#65C7C5", className: "swatch--aqua" },
  { name: "Soft White", hex: "#F7FAFC", className: "swatch--white" },
  { name: "Slate", hex: "#526575", className: "swatch--slate" },
  { name: "Light Aqua", hex: "#DDF3F1", className: "swatch--light" },
];

export function BrandCanvas() {
  return (
    <main className="brand-canvas">
      <div className="ambient ambient--one" aria-hidden="true" />
      <div className="ambient ambient--two" aria-hidden="true" />

      <div className="canvas-shell">
        <header className="identity-lockup" aria-labelledby="identity-name">
          <span className="identity-mark" aria-hidden="true"><span /></span>
          <div>
            <p className="eyebrow">Identidad visual · Base 01</p>
            <h1 id="identity-name">Fernando Augusto Zárate</h1>
            <p className="professional-line">
              Lic. en Kinesiología y Fisiatría <span aria-hidden="true">/</span>{" "}
              <strong>M.P. 915</strong>
            </p>
          </div>
        </header>

        <div className="system-grid">
          <div className="movement-panel">
            <div className="movement-copy">
              <p className="label label--light">Principio de marca</p>
              <p className="display-sample">Movimiento<br />con propósito.</p>
              <p className="body-sample body-sample--light">
                Una identidad precisa, humana y confiable para acompañar cada proceso de recuperación.
              </p>
            </div>
            <div className="motion-signature" aria-hidden="true">
              <span className="orbit orbit--outer" />
              <span className="orbit orbit--inner" />
              <span className="motion-dot" />
            </div>
          </div>

          <div className="type-panel">
            <p className="label">Sistema tipográfico</p>
            <div className="type-specimen">
              <p className="type-display">Aa</p>
              <div>
                <h2>Claridad que inspira confianza.</h2>
                <p>Jerarquías limpias y una lectura serena para comunicar con rigor profesional.</p>
              </div>
            </div>
            <div className="metadata-row" aria-label="Escala tipográfica">
              <span>Display / 64</span><span>Heading / 32</span>
              <span>Body / 16</span><span>Label / 12</span>
            </div>
          </div>

          <div className="palette-panel">
            <p className="label">Paleta oficial</p>
            <div className="swatches">
              {palette.map((color) => (
                <div className="swatch-card" key={color.hex}>
                  <span className={`swatch ${color.className}`} />
                  <span className="swatch-name">{color.name}</span>
                  <span className="swatch-hex">{color.hex}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="interaction-panel">
            <div>
              <p className="label">Interacción</p>
              <h3>Estados sutiles, respuesta clara.</h3>
            </div>
            <div className="control-group" aria-label="Muestras de controles">
              <button className="button button--primary" type="button">Acción principal</button>
              <button className="button button--secondary" type="button">Acción secundaria</button>
              <a className="text-link" href="#identity-name">Enlace de texto <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>

        <footer className="foundation-note">
          <span>Salud</span><i aria-hidden="true" /><span>Movimiento</span>
          <i aria-hidden="true" /><span>Recuperación</span><i aria-hidden="true" />
          <span>Confianza</span>
        </footer>
      </div>
    </main>
  );
}
