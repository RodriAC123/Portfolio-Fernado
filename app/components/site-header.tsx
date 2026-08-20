"use client";

import { useEffect, useRef, useState } from "react";

const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Formación", href: "#formacion" },
  { label: "Contacto", href: "#contacto" },
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#inicio");
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    const toggleButton = toggleRef.current;
    document.body.style.overflow = "hidden";

    const focusable = menuRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      (previousFocus ?? toggleButton)?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveHash(`#${visible.target.id}`);
      },
      { rootMargin: "-28% 0px -58%", threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="#inicio" aria-label="Fernando Zárate, ir al inicio">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>Fernando <strong>Zárate</strong></span>
        </a>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {navigation.map((item) => (
            <a
              className={activeHash === item.href ? "is-active" : undefined}
              href={item.href}
              key={item.href}
              aria-current={activeHash === item.href ? "location" : undefined}
              onClick={() => setActiveHash(item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href="#contacto">Solicitar turno</a>

        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      <div
        ref={menuRef}
        id="mobile-menu"
        className={`mobile-menu${isOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        aria-hidden={!isOpen}
      >
        <nav aria-label="Navegación móvil">
          {navigation.map((item, index) => (
            <a
              className={activeHash === item.href ? "is-active" : undefined}
              href={item.href}
              key={item.href}
              aria-current={activeHash === item.href ? "location" : undefined}
              onClick={() => {
                setActiveHash(item.href);
                closeMenu();
              }}
              tabIndex={isOpen ? 0 : -1}
            >
              <span>0{index + 1}</span>{item.label}
            </a>
          ))}
        </nav>
        <a className="mobile-cta" href="#contacto" onClick={closeMenu} tabIndex={isOpen ? 0 : -1}>
          Solicitar turno <span aria-hidden="true">↗</span>
        </a>
        <p>Lic. en Kinesiología y Fisiatría · M.P. 915</p>
      </div>
    </header>
  );
}
