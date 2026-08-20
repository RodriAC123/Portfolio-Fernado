"use client";

import { ChangeEvent, FormEvent, useRef, useState } from "react";
import {
  ATTENTION_HOURS,
  CURRENT_OFFICE,
  PROFESSIONAL_EMAIL,
  PROFESSIONAL_WHATSAPP_DISPLAY,
  PROFESSIONAL_WHATSAPP_URL,
} from "../professional-contact";

type FieldName = "name" | "email" | "message";
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;

function WhatsAppIcon() {
  return (
    <svg className="contact-channel-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg className="contact-channel-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

const getError = (field: FieldName, value: string) => {
  const cleanValue = value.trim();
  if (!cleanValue) return "Este campo es obligatorio.";
  if (field === "name" && cleanValue.length < 2) return "Ingresá al menos 2 caracteres.";
  if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanValue)) return "Ingresá un email válido.";
  if (field === "message" && cleanValue.length < 10) return "Ingresá al menos 10 caracteres.";
  return "";
};

export function Contact() {
  const [values, setValues] = useState<FormValues>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = event.target.name as FieldName;
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      const nextError = getError(field, value);
      setErrors((current) => ({ ...current, [field]: nextError || undefined }));
    }
    setStatus("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    (Object.keys(values) as FieldName[]).forEach((field) => {
      const error = getError(field, values[field]);
      if (error) nextErrors[field] = error;
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("Revisá los campos señalados antes de continuar.");
      const firstField = Object.keys(nextErrors)[0];
      const firstInvalid = formRef.current?.querySelector<HTMLElement>(`[name="${firstField}"]`);
      window.requestAnimationFrame(() => firstInvalid?.focus());
      return;
    }

    const subject = encodeURIComponent(`Solicitud de turno — ${values.name.trim()}`);
    const body = encodeURIComponent(
      `Nombre: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\nMensaje:\n${values.message.trim()}`,
    );
    window.location.href = `mailto:${PROFESSIONAL_EMAIL}?subject=${subject}&body=${body}`;
    setStatus("Se abrió tu aplicación de correo con la consulta preparada.");
  };

  return (
    <section className="contact" id="contacto" aria-labelledby="contact-title">
      <div className="section-shell contact-shell">
        <div className="contact-heading">
          <p className="micro-label"><span>04</span> Contacto</p>
          <h2 id="contact-title">Solicitar<br />un turno.</h2>
          <p>Prepará tu consulta para contactar a Fernando de forma clara y directa.</p>

          <div className="contact-details">
            <div className="contact-identity">
              <strong>Fernando Augusto Zárate</strong>
              <span>Lic. en Kinesiología y Fisiatría · M.P. 915</span>
            </div>

            <div className="contact-location">
              <p>Lugar de atención</p>
              <strong>{CURRENT_OFFICE.name}</strong>
              <address>{CURRENT_OFFICE.address}</address>
            </div>

            <div className="contact-schedule" aria-labelledby="contact-schedule-title">
              <p id="contact-schedule-title">Horarios</p>
              <ul>
                {ATTENTION_HOURS.map(({ day, hours }) => (
                  <li key={day}>
                    <span>{day}</span>
                    <strong>{hours}</strong>
                  </li>
                ))}
              </ul>
            </div>

            <div className="contact-channels" aria-label="Medios de contacto">
              <div className="contact-channel contact-channel--whatsapp">
                <p>WhatsApp</p>
                <a
                  href={PROFESSIONAL_WHATSAPP_URL}
                  aria-label={`Contactar a Fernando Augusto Zárate por WhatsApp al ${PROFESSIONAL_WHATSAPP_DISPLAY}`}
                >
                  <WhatsAppIcon />
                  {PROFESSIONAL_WHATSAPP_DISPLAY} <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="contact-channel contact-channel--email">
                <p>Email</p>
                <a className="mail-link" href={`mailto:${PROFESSIONAL_EMAIL}`}>
                  <EmailIcon />
                  {PROFESSIONAL_EMAIL} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="contact-name">Nombre</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              minLength={2}
              value={values.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
          </div>

          <div className="field">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
          </div>

          <div className="field field--message">
            <label htmlFor="contact-message">Mensaje</label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              minLength={10}
              value={values.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
            {errors.message && <span className="field-error" id="message-error">{errors.message}</span>}
          </div>

          <button className="submit-button" type="submit">
            Solicitar turno <span aria-hidden="true">↗</span>
          </button>
          <p className="form-status" role="status" aria-live="polite">{status}</p>
        </form>
      </div>
    </section>
  );
}
