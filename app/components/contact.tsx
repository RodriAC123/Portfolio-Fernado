"use client";

import { ChangeEvent, FormEvent, useRef, useState } from "react";

type FieldName = "name" | "email" | "message";
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;

const CONTACT_EMAIL = "";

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
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setStatus(
      CONTACT_EMAIL
        ? "Se abrió tu aplicación de correo con la consulta preparada."
        : "Se abrió tu aplicación de correo. Falta incorporar el destinatario profesional antes de enviar.",
    );
  };

  return (
    <section className="contact" id="contacto" aria-labelledby="contact-title">
      <div className="section-shell contact-shell">
        <div className="contact-heading">
          <p className="micro-label"><span>04</span> Contacto</p>
          <h2 id="contact-title">Solicitar<br />un turno.</h2>
          <p>Prepará tu consulta para contactar a Fernando de forma clara y directa.</p>
          <a className="mail-link" href="mailto:?subject=Consulta%20kinesiológica">
            Abrir aplicación de correo <span aria-hidden="true">↗</span>
          </a>
          {!CONTACT_EMAIL && (
            <p className="contact-notice">El email profesional no fue incluido en la información disponible.</p>
          )}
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
