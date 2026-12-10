"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminSidebar } from "@/components/admin-sidebar";
import { CheckIcon, ChevronRightIcon, CloseIcon, PlusCircleIcon } from "@/components/icons";
import type {
  LandingContent,
  LandingService,
} from "@/domain/entities/landing-content";

type TabId = "portada" | "servicios" | "ubicacion" | "contacto" | "cierre";

const TABS: { id: TabId; label: string }[] = [
  { id: "portada", label: "Marca y portada" },
  { id: "servicios", label: "Servicios y precios" },
  { id: "ubicacion", label: "Ubicación" },
  { id: "contacto", label: "Contacto" },
  { id: "cierre", label: "Testimonio y cierre" },
];

const SERVICE_ICONS = [
  { value: "bath", label: "Baño e higiene" },
  { value: "scissors", label: "Corte y estilismo" },
  { value: "ear", label: "Limpieza y cuidado" },
  { value: "sparkles", label: "Servicio especial" },
];

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div className="field">
      <label>{label}</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  hint?: string;
}) {
  return (
    <div className="field">
      <label>{label}</label>
      <textarea
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
      {hint ? <span className="field-hint">{hint}</span> : null}
    </div>
  );
}

export function GestionLanding({ landing }: { landing: LandingContent }) {
  const router = useRouter();
  const [content, setContent] = useState<LandingContent>(landing);
  const [tab, setTab] = useState<TabId>("portada");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  function touch() {
    setSaved(false);
  }

  function setBrand(field: "brandName" | "brandSubtitle", value: string) {
    touch();
    setContent((prev) => ({ ...prev, [field]: value }));
  }

  function setHero(field: keyof LandingContent["hero"], value: string) {
    touch();
    setContent((prev) => ({ ...prev, hero: { ...prev.hero, [field]: value } }));
  }

  function setTrust(field: keyof LandingContent["trust"], value: string) {
    touch();
    setContent((prev) => ({ ...prev, trust: { ...prev.trust, [field]: value } }));
  }

  function setLocation(field: keyof LandingContent["location"], value: string) {
    touch();
    setContent((prev) => ({ ...prev, location: { ...prev.location, [field]: value } }));
  }

  function setContact(field: keyof LandingContent["contact"], value: string) {
    touch();
    setContent((prev) => ({ ...prev, contact: { ...prev.contact, [field]: value } }));
  }

  function setQuote(field: "text" | "author", value: string) {
    touch();
    setContent((prev) => ({ ...prev, quote: { ...prev.quote, [field]: value } }));
  }

  function setQuoteChips(value: string) {
    touch();
    setContent((prev) => ({
      ...prev,
      quote: { ...prev.quote, chips: value.split("\n") },
    }));
  }

  function setCta(field: keyof LandingContent["cta"], value: string) {
    touch();
    setContent((prev) => ({ ...prev, cta: { ...prev.cta, [field]: value } }));
  }

  function setFooter(field: keyof LandingContent["footer"], value: string) {
    touch();
    setContent((prev) => ({ ...prev, footer: { ...prev.footer, [field]: value } }));
  }

  function updateService(index: number, patch: Partial<LandingService>) {
    touch();
    setContent((prev) => ({
      ...prev,
      services: prev.services.map((service, position) =>
        position === index ? { ...service, ...patch } : service,
      ),
    }));
  }

  function addService() {
    touch();
    setContent((prev) => ({
      ...prev,
      services: [
        ...prev.services,
        {
          id: `servicio-${Date.now()}`,
          name: "Nuevo servicio",
          tagline: "",
          category: "",
          icon: "sparkles",
          price: 0,
          priceNote: "Desde",
          durationMinutes: 30,
          description: "",
          features: [],
          imageUrl: "",
          imageAlt: "",
          popular: false,
        },
      ],
    }));
  }

  function removeService(index: number) {
    touch();
    setContent((prev) => ({
      ...prev,
      services: prev.services.filter((_, position) => position !== index),
    }));
  }

  function moveService(index: number, direction: -1 | 1) {
    touch();
    setContent((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.services.length) return prev;

      const services = [...prev.services];
      [services[index], services[target]] = [services[target], services[index]];
      return { ...prev, services };
    });
  }

  async function handleSave() {
    if (saving) return;

    setSaving(true);
    setError(null);
    setSaved(false);

    try {
      const response = await fetch("/api/admin/landing", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });

      const result = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error ?? "No pudimos guardar los cambios.");
      }

      setSaved(true);
      router.refresh();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Ocurrió un error.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="screen active" id="gestion-landing">
      <div className="app-shell">
        <AdminSidebar />
        <div className="main-area">
          <div className="topbar">
            <div>
              <h1>Contenido de la landing</h1>
              <div className="sub">
                Edita los textos, servicios, precios, ubicación y contactos sin tocar el código.
              </div>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => void handleSave()}
              disabled={saving}
            >
              {saving ? "Guardando..." : "Guardar cambios"}
            </button>
          </div>

          <div className="landing-editor-tabs">
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`filter-pill${tab === item.id ? " active" : ""}`}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {error ? (
            <div className="auth-error" role="alert">
              {error}
            </div>
          ) : null}

          {saved ? (
            <div className="landing-saved" role="status">
              <CheckIcon size={14} />
              Cambios guardados. La landing ya los está mostrando.
            </div>
          ) : null}

          {tab === "portada" ? (
            <>
              <div className="landing-card">
                <h3>Marca</h3>
                <p className="sub">Nombre y descripción corta que aparecen en la barra superior.</p>
                <div className="landing-grid-2">
                  <Field
                    label="Nombre de la marca"
                    value={content.brandName}
                    onChange={(value) => setBrand("brandName", value)}
                  />
                  <Field
                    label="Subtítulo"
                    value={content.brandSubtitle}
                    onChange={(value) => setBrand("brandSubtitle", value)}
                  />
                </div>
              </div>

              <div className="landing-card">
                <h3>Portada principal</h3>
                <p className="sub">
                  Personaliza el mensaje de bienvenida y la imagen que ven tus clientes al entrar.
                </p>
                <Field
                  label="Frase destacada superior"
                  value={content.hero.pill}
                  onChange={(value) => setHero("pill", value)}
                />
                <div className="landing-grid-2">
                  <Field
                    label="Título principal"
                    value={content.hero.title}
                    onChange={(value) => setHero("title", value)}
                  />
                  <Field
                    label="Texto a resaltar dentro del título"
                    value={content.hero.highlight}
                    onChange={(value) => setHero("highlight", value)}
                    placeholder="de primer nivel"
                  />
                </div>
                <TextArea
                  label="Descripción"
                  value={content.hero.description}
                  onChange={(value) => setHero("description", value)}
                  rows={3}
                />
                <div className="landing-grid-2">
                  <Field
                    label="URL de la imagen principal"
                    value={content.hero.imageUrl}
                    onChange={(value) => setHero("imageUrl", value)}
                    placeholder="https://..."
                  />
                  <Field
                    label="Texto alternativo de la imagen"
                    value={content.hero.imageAlt}
                    onChange={(value) => setHero("imageAlt", value)}
                  />
                </div>
                <Field
                  label="Texto de la insignia flotante"
                  value={content.hero.badgeText}
                  onChange={(value) => setHero("badgeText", value)}
                />
              </div>

              <div className="landing-card">
                <h3>Indicadores de confianza</h3>
                <p className="sub">Los cuatro datos que se muestran debajo del botón principal.</p>
                <div className="landing-grid-2">
                  <Field
                    label="Valor servicios"
                    value={content.trust.servicesValue}
                    onChange={(value) => setTrust("servicesValue", value)}
                  />
                  <Field
                    label="Texto servicios"
                    value={content.trust.servicesLabel}
                    onChange={(value) => setTrust("servicesLabel", value)}
                  />
                  <Field
                    label="Valor mascotas"
                    value={content.trust.petsValue}
                    onChange={(value) => setTrust("petsValue", value)}
                  />
                  <Field
                    label="Texto mascotas"
                    value={content.trust.petsLabel}
                    onChange={(value) => setTrust("petsLabel", value)}
                  />
                  <Field
                    label="Calificación"
                    value={content.trust.ratingValue}
                    onChange={(value) => setTrust("ratingValue", value)}
                  />
                  <Field
                    label="Texto calificación"
                    value={content.trust.ratingLabel}
                    onChange={(value) => setTrust("ratingLabel", value)}
                  />
                  <Field
                    label="Ciudad"
                    value={content.trust.cityValue}
                    onChange={(value) => setTrust("cityValue", value)}
                  />
                  <Field
                    label="Texto ciudad"
                    value={content.trust.cityLabel}
                    onChange={(value) => setTrust("cityLabel", value)}
                  />
                </div>
              </div>
            </>
          ) : null}

          {tab === "servicios" ? (
            <div className="landing-card">
              <div className="landing-card-head">
                <div>
                  <h3>Servicios y precios</h3>
                  <p className="sub">
                    Lo que edites aquí se refleja en la sección de servicios de la landing.
                  </p>
                </div>
                <button type="button" className="btn btn-ghost btn-sm" onClick={addService}>
                  <PlusCircleIcon size={14} /> Agregar servicio
                </button>
              </div>

              {content.services.length === 0 ? (
                <div className="table-empty">
                  Aún no hay servicios. Agrega el primero para mostrarlo en la landing.
                </div>
              ) : null}

              {content.services.map((service, index) => (
                <div className="landing-service-editor" key={service.id}>
                  <div className="landing-service-head">
                    <div>
                      <b>{service.name || `Servicio ${index + 1}`}</b>
                      <span className="muted-text">
                        {service.category || "Sin categoría"} · ${service.price.toLocaleString("es-CO")}
                      </span>
                    </div>
                    <div className="landing-service-actions">
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => moveService(index, -1)}
                        disabled={index === 0}
                        aria-label="Mover servicio arriba"
                        title="Subir"
                      >
                        <ChevronRightIcon size={14} style={{ transform: "rotate(-90deg)" }} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => moveService(index, 1)}
                        disabled={index === content.services.length - 1}
                        aria-label="Mover servicio abajo"
                        title="Bajar"
                      >
                        <ChevronRightIcon size={14} style={{ transform: "rotate(90deg)" }} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn danger"
                        onClick={() => removeService(index)}
                        aria-label={`Eliminar ${service.name}`}
                        title="Eliminar"
                      >
                        <CloseIcon size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="landing-grid-2">
                    <Field
                      label="Nombre del servicio"
                      value={service.name}
                      onChange={(value) => updateService(index, { name: value })}
                    />
                    <Field
                      label="Categoría"
                      value={service.category}
                      onChange={(value) => updateService(index, { category: value })}
                    />
                  </div>

                  <Field
                    label="Frase corta (tagline)"
                    value={service.tagline}
                    onChange={(value) => updateService(index, { tagline: value })}
                  />

                  <TextArea
                    label="Descripción"
                    value={service.description}
                    onChange={(value) => updateService(index, { description: value })}
                    rows={3}
                  />

                  <div className="landing-grid-3">
                    <Field
                      label="Precio (COP)"
                      type="number"
                      value={String(service.price)}
                      onChange={(value) =>
                        updateService(index, { price: value === "" ? 0 : Number(value) })
                      }
                    />
                    <Field
                      label="Texto antes del precio"
                      value={service.priceNote}
                      onChange={(value) => updateService(index, { priceNote: value })}
                      placeholder="Desde"
                    />
                    <Field
                      label="Duración (minutos)"
                      type="number"
                      value={String(service.durationMinutes)}
                      onChange={(value) =>
                        updateService(index, {
                          durationMinutes: value === "" ? 0 : Number(value),
                        })
                      }
                    />
                  </div>

                  <div className="landing-grid-3">
                    <div className="field">
                      <label>Icono</label>
                      <select
                        value={service.icon}
                        onChange={(event) => updateService(index, { icon: event.target.value })}
                      >
                        {SERVICE_ICONS.map((item) => (
                          <option key={item.value} value={item.value}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <Field
                      label="URL de la imagen"
                      value={service.imageUrl}
                      onChange={(value) => updateService(index, { imageUrl: value })}
                      placeholder="https://..."
                    />
                    <Field
                      label="Texto alternativo de la imagen"
                      value={service.imageAlt}
                      onChange={(value) => updateService(index, { imageAlt: value })}
                    />
                  </div>

                  <TextArea
                    label="Características incluidas"
                    value={service.features.join("\n")}
                    onChange={(value) =>
                      updateService(index, { features: value.split("\n") })
                    }
                    rows={4}
                    hint="Escribe una característica por línea."
                  />

                  <label className="check-row" htmlFor={`service-popular-${service.id}`}>
                    <input
                      id={`service-popular-${service.id}`}
                      type="checkbox"
                      checked={service.popular}
                      onChange={(event) =>
                        updateService(index, { popular: event.target.checked })
                      }
                    />
                    Destacar como &quot;Más solicitado&quot;
                  </label>
                </div>
              ))}
            </div>
          ) : null}

          {tab === "ubicacion" ? (
            <div className="landing-card">
              <h3>Ubicación y atención</h3>
              <p className="sub">Dirección, horarios e información de agendamiento.</p>
              <div className="landing-grid-2">
                <Field
                  label="Frase destacada"
                  value={content.location.pill}
                  onChange={(value) => setLocation("pill", value)}
                />
                <Field
                  label="Título de la sección"
                  value={content.location.title}
                  onChange={(value) => setLocation("title", value)}
                />
              </div>
              <TextArea
                label="Introducción"
                value={content.location.intro}
                onChange={(value) => setLocation("intro", value)}
                rows={2}
              />
              <TextArea
                label="Dirección"
                value={content.location.address}
                onChange={(value) => setLocation("address", value)}
                rows={2}
              />
              <TextArea
                label="Horarios de atención"
                value={content.location.hours}
                onChange={(value) => setLocation("hours", value)}
                rows={2}
              />
              <TextArea
                label="Información de agendamiento digital"
                value={content.location.booking}
                onChange={(value) => setLocation("booking", value)}
                rows={2}
              />
              <Field
                label="Enlace del mapa (opcional)"
                value={content.location.mapUrl}
                onChange={(value) => setLocation("mapUrl", value)}
                placeholder="https://maps.google.com/..."
              />
            </div>
          ) : null}

          {tab === "contacto" ? (
            <div className="landing-card">
              <h3>Contactos</h3>
              <p className="sub">
                Estos datos se muestran en la sección de contacto de la landing. Deja un campo vacío
                para ocultarlo.
              </p>
              <div className="landing-grid-2">
                <Field
                  label="Teléfono"
                  value={content.contact.phone}
                  onChange={(value) => setContact("phone", value)}
                  placeholder="+57 300 000 0000"
                />
                <Field
                  label="WhatsApp"
                  value={content.contact.whatsapp}
                  onChange={(value) => setContact("whatsapp", value)}
                  placeholder="+57 300 000 0000"
                />
                <Field
                  label="Correo electrónico"
                  type="email"
                  value={content.contact.email}
                  onChange={(value) => setContact("email", value)}
                  placeholder="contacto@beststyle.com"
                />
                <Field
                  label="Instagram"
                  value={content.contact.instagram}
                  onChange={(value) => setContact("instagram", value)}
                  placeholder="@beststyle"
                />
              </div>
            </div>
          ) : null}

          {tab === "cierre" ? (
            <>
              <div className="landing-card">
                <h3>Testimonio</h3>
                <p className="sub">El mensaje de confianza que aparece antes de la ubicación.</p>
                <TextArea
                  label="Texto del testimonio"
                  value={content.quote.text}
                  onChange={(value) => setQuote("text", value)}
                  rows={3}
                />
                <Field
                  label="Autor del testimonio"
                  value={content.quote.author}
                  onChange={(value) => setQuote("author", value)}
                />
                <TextArea
                  label="Etiquetas de confianza"
                  value={content.quote.chips.join("\n")}
                  onChange={setQuoteChips}
                  rows={3}
                  hint="Escribe una etiqueta por línea."
                />
              </div>

              <div className="landing-card">
                <h3>Llamado final y pie de página</h3>
                <p className="sub">El bloque de cierre y la información del footer.</p>
                <Field
                  label="Título del llamado final"
                  value={content.cta.title}
                  onChange={(value) => setCta("title", value)}
                />
                <TextArea
                  label="Descripción del llamado final"
                  value={content.cta.description}
                  onChange={(value) => setCta("description", value)}
                  rows={2}
                />
                <div className="landing-grid-2">
                  <Field
                    label="Texto del pie de página"
                    value={content.footer.note}
                    onChange={(value) => setFooter("note", value)}
                  />
                  <Field
                    label="Servicios del pie de página"
                    value={content.footer.services}
                    onChange={(value) => setFooter("services", value)}
                  />
                </div>
              </div>
            </>
          ) : null}

          <div className="landing-save-bar">
            <span className="muted-text">
              Los cambios se guardan en la base de datos y se publican al instante.
            </span>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => void handleSave()}
              disabled={saving}
            >
              {saving ? "Guardando..." : "Guardar cambios"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
