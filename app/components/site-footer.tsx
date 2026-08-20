const footerNavigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre Fernando", href: "#sobre-mi" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Formación", href: "#formacion" },
  { label: "Contacto", href: "#contacto" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-shell">
        <a className="footer-brand" href="#inicio">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>Fernando Augusto <strong>Zárate</strong></span>
        </a>
        <div className="footer-credentials">
          <p>Lic. en Kinesiología y Fisiatría</p>
          <span>M.P. 915</span>
        </div>
        <nav aria-label="Navegación del pie de página">
          {footerNavigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </nav>
        <p className="copyright">© {new Date().getFullYear()} Fernando Augusto Zárate</p>
      </div>
    </footer>
  );
}
