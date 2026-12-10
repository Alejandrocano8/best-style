"use client";

import { useState, type ReactNode } from "react";
import { GotoLink } from "@/components/nav-context";
import type { LandingContent, LandingService } from "@/domain/entities/landing-content";
import {
  CameraIcon,
  CheckIcon,
  ChevronRightIcon,
  ClockIcon,
  InstagramIcon,
  LeafIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  PawIcon,
  PhoneIcon,
  RocketIcon,
  ServiceIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  SparklesIcon,
  StarIcon,
  StethoscopeIcon,
} from "@/components/icons";

function formatPrice(price: number) {
  return `$${price.toLocaleString("es-CO")}`;
}

function renderHeroTitle(title: string, highlight: string): ReactNode {
  if (!highlight) return title;

  const index = title.indexOf(highlight);
  if (index === -1) return title;

  return (
    <>
      {title.slice(0, index)}
      <span className="highlight">{highlight}</span>
      {title.slice(index + highlight.length)}
    </>
  );
}

function whatsappUrl(value: string) {
  const digits = value.replace(/[^\d]/g, "");
  return digits ? `https://wa.me/${digits}` : "";
}

function instagramUrl(value: string) {
  if (!value) return "";
  if (value.startsWith("http")) return value;
  return `https://instagram.com/${value.replace(/^@/, "")}`;
}

const QUOTE_ICONS = [LeafIcon, ShieldCheckIcon, StethoscopeIcon];

export function Landing({ landing }: { landing: LandingContent }) {
  const services = landing.services;
  const [activeId, setActiveId] = useState<string>(services[0]?.id ?? "");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const isExpanded = (id: string) => (hoveredId ? hoveredId === id : activeId === id);

  const { contact } = landing;
  const whatsapp = whatsappUrl(contact.whatsapp);
  const instagram = instagramUrl(contact.instagram);
  const hasContact = Boolean(contact.phone || contact.whatsapp || contact.email || contact.instagram);

  return (
    <section className="screen active lp-screen" id="landing">
      {/* ---------- NAVBAR ---------- */}
      <nav className="lp-nav">
        <div className="brand">
          <div className="brand-mark">{landing.brandName.charAt(0) || "B"}</div>
          <div className="brand-text">
            <span className="brand-name">{landing.brandName}</span>
            <span className="brand-subtitle">{landing.brandSubtitle}</span>
          </div>
        </div>
        <div className="pub-links">
          <a href="#servicios">Servicios</a>
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#ubicacion">Ubicación</a>
          {hasContact ? <a href="#contacto">Contacto</a> : null}
          <GotoLink to="login">Iniciar sesión</GotoLink>
          <GotoLink to="agendar-cita" className="btn btn-primary btn-sm">
            Agendar cita
          </GotoLink>
        </div>
      </nav>

      {/* ---------- HERO SECTION ---------- */}
      <div className="lp-hero">
        <div>
          <div className="lp-pill">
            <SparklesIcon size={14} />
            <span>{landing.hero.pill}</span>
          </div>
          <h1>{renderHeroTitle(landing.hero.title, landing.hero.highlight)}</h1>
          <p className="lead">{landing.hero.description}</p>
          <div className="lp-hero-actions">
            <GotoLink to="agendar-cita" className="btn btn-primary">
              <span>Agendar una cita</span>
              <ChevronRightIcon size={16} />
            </GotoLink>
            <GotoLink to="registro-cliente" className="btn btn-ghost">
              Crear cuenta
            </GotoLink>
          </div>
          <div className="lp-trust">
            <div>
              <b>{landing.trust.servicesValue}</b>
              <span>{landing.trust.servicesLabel}</span>
            </div>
            <div>
              <b>{landing.trust.petsValue}</b>
              <span>{landing.trust.petsLabel}</span>
            </div>
            <div>
              <b style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                {landing.trust.ratingValue} <StarIcon size={18} style={{ color: "#f59e0b" }} />
              </b>
              <span>{landing.trust.ratingLabel}</span>
            </div>
            <div>
              <b>{landing.trust.cityValue}</b>
              <span>{landing.trust.cityLabel}</span>
            </div>
          </div>
        </div>

        {/* Hero visual con imagen destacada */}
        <div className="lp-hero-showcase">
          <div className="lp-floating-badge">
            <StarIcon size={15} style={{ color: "#f59e0b" }} />
            <span>{landing.hero.badgeText}</span>
          </div>

          <div className="lp-hero-photo-wrap">
            {landing.hero.imageUrl ? (
              <img src={landing.hero.imageUrl} alt={landing.hero.imageAlt} loading="eager" />
            ) : (
              <div className="lp-image-placeholder">
                <PawIcon size={64} style={{ color: "var(--pine-dark)" }} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ---------- SECCIÓN DE SERVICIOS INTERACTIVA ---------- */}
      <div className="lp-section" id="servicios">
        <div className="lp-section-head">
          <div>
            <div className="lp-pill">
              <PawIcon size={14} />
              <span>Nuestros Servicios Especializados</span>
            </div>
            <h2>El cuidado que tu mascota merece</h2>
          </div>
          <p>
            Pasa el mouse sobre cualquier servicio para desplegar sus <b>características</b>,{" "}
            <b>precio</b> y el <b>espacio de imagen</b> en tiempo real.
          </p>
        </div>

        {services.length === 0 ? (
          <div className="lp-service-empty">
            <PawIcon size={28} style={{ color: "var(--pine-dark)" }} />
            <span>Muy pronto publicaremos nuestros servicios.</span>
          </div>
        ) : (
          <div className="lp-services-grid" onMouseLeave={() => setHoveredId(null)}>
            {services.map((service: LandingService) => {
              const expanded = isExpanded(service.id);

              return (
                <div
                  key={service.id}
                  className={`lp-service-card ${expanded ? "is-active" : ""}`}
                  onMouseEnter={() => setHoveredId(service.id)}
                  onClick={() => setActiveId(service.id)}
                >
                  {/* Cabecera del servicio (siempre visible) */}
                  <div className="lp-service-header">
                    <div className="lp-service-icon-box">
                      <ServiceIcon icon={service.icon} name={service.name} size={26} />
                    </div>
                    <span className={`lp-service-badge ${service.popular ? "popular" : ""}`}>
                      {service.popular ? (
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                          <StarIcon size={12} /> Más solicitado
                        </span>
                      ) : (
                        service.category
                      )}
                    </span>
                  </div>

                  <h3>{service.name}</h3>
                  <p className="lp-service-summary">{service.description}</p>

                  {/* Previsualización rápida de precio */}
                  <div className="lp-service-quick-preview">
                    <span>
                      {service.priceNote} <b>{formatPrice(service.price)}</b>
                    </span>
                    <span>{service.durationMinutes} min aprox.</span>
                  </div>

                  {/* Indicador interactivo */}
                  <div className="lp-expand-prompt">
                    <span>{expanded ? "Detalles desplegados" : "Pasa el mouse para ver detalles e imagen"}</span>
                    <span className="chevron" aria-hidden="true">
                      <ChevronRightIcon size={14} />
                    </span>
                  </div>

                  {/* Desplegable: imagen, precio y características */}
                  <div className="lp-service-drawer">
                    <div className="lp-service-image-slot">
                      {service.imageUrl ? (
                        <img
                          src={service.imageUrl}
                          alt={service.imageAlt || service.name}
                          className="lp-service-img"
                          loading="lazy"
                        />
                      ) : (
                        <div className="lp-image-placeholder">
                          <PawIcon size={44} style={{ color: "var(--pine-dark)" }} />
                        </div>
                      )}
                      <div className="lp-service-image-tag">
                        <CameraIcon size={13} />
                        <span>Resultado Best Style · {service.category}</span>
                      </div>
                    </div>

                    <div className="lp-service-price-banner">
                      <div className="lp-price-info">
                        <span className="label">Precio estimado</span>
                        <div>
                          <span className="amount">{formatPrice(service.price)}</span>
                          <span className="currency">COP</span>
                        </div>
                      </div>
                      <div className="lp-duration-pill">
                        <ClockIcon size={14} />
                        <span>{service.durationMinutes} min aprox.</span>
                      </div>
                    </div>

                    {service.features.filter((feature) => feature.trim()).length > 0 ? (
                      <div className="lp-service-features">
                        <div className="lp-features-title">
                          <SparklesIcon size={14} style={{ color: "var(--pine-dark)" }} />
                          <span>Características incluidas:</span>
                        </div>
                        <ul className="lp-features-list">
                          {service.features.filter((feature) => feature.trim()).map((feature, idx) => (
                            <li key={idx}>
                              <span className="lp-check-icon">
                                <CheckIcon size={11} />
                              </span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    <GotoLink to="agendar-cita" className="btn btn-primary lp-service-btn">
                      <span>Agendar {service.name}</span>
                      <ChevronRightIcon size={15} />
                    </GotoLink>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ---------- CÓMO FUNCIONA ---------- */}
      <div className="lp-section" id="como-funciona" style={{ paddingTop: 20 }}>
        <div className="lp-section-head">
          <div>
            <div className="lp-pill">
              <RocketIcon size={14} />
              <span>Proceso Simple y Rápido</span>
            </div>
            <h2>Cómo funciona {landing.brandName}</h2>
          </div>
          <p>
            Diseñamos cada paso para que agendar el servicio de tu mascota sea fácil, rápido y seguro.
          </p>
        </div>

        <div className="lp-steps">
          <div className="lp-step-card">
            <div className="lp-step-num">1</div>
            <h4>Crea tu cuenta</h4>
            <p>
              Regístrate en menos de un minuto como propietario para acceder a tu historial y citas.
            </p>
          </div>
          <div className="lp-step-card">
            <div className="lp-step-num">2</div>
            <h4>Registra tu mascota</h4>
            <p>
              Guarda su nombre, raza, edad y detalles de salud o temperamento para personalizar su atención.
            </p>
          </div>
          <div className="lp-step-card">
            <div className="lp-step-num">3</div>
            <h4>Agenda su cita</h4>
            <p>
              Elige el servicio, selecciona la fecha y el horario disponible en segundos con confirmación inmediata.
            </p>
          </div>
        </div>
      </div>

      {/* ---------- TESTIMONIAL Y CONFIANZA ---------- */}
      <div className="lp-quote">
        <div className="lp-quote-stars" aria-label="5 de 5 estrellas">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon key={i} size={18} />
          ))}
        </div>
        <p>&quot;{landing.quote.text}&quot;</p>
        <span className="author">{landing.quote.author}</span>
        {landing.quote.chips.filter((chip) => chip.trim()).length > 0 ? (
          <div className="lp-quote-chips">
            {landing.quote.chips.filter((chip) => chip.trim()).map((chip, index) => {
              const ChipIcon = QUOTE_ICONS[index % QUOTE_ICONS.length];
              return (
                <span key={index}>
                  <ChipIcon size={14} style={{ color: "var(--pine-dark)" }} />
                  {chip}
                </span>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* ---------- UBICACIÓN Y HORARIOS ---------- */}
      <div className="lp-section" id="ubicacion" style={{ paddingTop: 10 }}>
        <div className="lp-section-head">
          <div>
            <div className="lp-pill">
              <MapPinIcon size={14} />
              <span>{landing.location.pill}</span>
            </div>
            <h2>{landing.location.title}</h2>
          </div>
          <p>{landing.location.intro}</p>
        </div>

        <div className="lp-location-grid">
          <div className="lp-location-card">
            <div className="lp-location-icon">
              <MapPinIcon size={20} />
            </div>
            <div>
              <h4>Dirección</h4>
              <p>{landing.location.address}</p>
              {landing.location.mapUrl ? (
                <a
                  href={landing.location.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="lp-map-link"
                >
                  Ver en el mapa
                  <ChevronRightIcon size={12} />
                </a>
              ) : null}
            </div>
          </div>
          <div className="lp-location-card">
            <div className="lp-location-icon">
              <ClockIcon size={20} />
            </div>
            <div>
              <h4>Horarios de atención</h4>
              <p>{landing.location.hours}</p>
            </div>
          </div>
          <div className="lp-location-card">
            <div className="lp-location-icon">
              <SmartphoneIcon size={20} />
            </div>
            <div>
              <h4>Agendamiento Digital</h4>
              <p>{landing.location.booking}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- CONTACTO ---------- */}
      {hasContact ? (
        <div className="lp-section" id="contacto" style={{ paddingTop: 0 }}>
          <div className="lp-section-head">
            <div>
              <div className="lp-pill">
                <PhoneIcon size={14} />
                <span>Estamos para ayudarte</span>
              </div>
              <h2>Contáctanos</h2>
            </div>
            <p>
              Escríbenos o llámanos para resolver tus dudas antes de agendar la cita de tu mascota.
            </p>
          </div>

          <div className="lp-location-grid">
            {contact.phone ? (
              <a className="lp-location-card lp-contact-card" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                <div className="lp-location-icon">
                  <PhoneIcon size={20} />
                </div>
                <div>
                  <h4>Teléfono</h4>
                  <p>{contact.phone}</p>
                </div>
              </a>
            ) : null}
            {contact.whatsapp && whatsapp ? (
              <a
                className="lp-location-card lp-contact-card"
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                <div className="lp-location-icon">
                  <MessageCircleIcon size={20} />
                </div>
                <div>
                  <h4>WhatsApp</h4>
                  <p>{contact.whatsapp}</p>
                </div>
              </a>
            ) : null}
            {contact.email ? (
              <a className="lp-location-card lp-contact-card" href={`mailto:${contact.email}`}>
                <div className="lp-location-icon">
                  <MailIcon size={20} />
                </div>
                <div>
                  <h4>Correo</h4>
                  <p>{contact.email}</p>
                </div>
              </a>
            ) : null}
            {contact.instagram && instagram ? (
              <a
                className="lp-location-card lp-contact-card"
                href={instagram}
                target="_blank"
                rel="noreferrer"
              >
                <div className="lp-location-icon">
                  <InstagramIcon size={20} />
                </div>
                <div>
                  <h4>Instagram</h4>
                  <p>{contact.instagram}</p>
                </div>
              </a>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* ---------- CTA FINAL ---------- */}
      <div className="lp-cta">
        <div>
          <h2>{landing.cta.title}</h2>
          <p>{landing.cta.description}</p>
        </div>
        <GotoLink to="agendar-cita" className="btn">
          <span>Agendar una cita ahora</span>
          <ChevronRightIcon size={16} />
        </GotoLink>
      </div>

      {/* ---------- FOOTER ---------- */}
      <div className="site-footer">
        <span>{landing.footer.note}</span>
        <div className="site-footer-links">
          <a href="#servicios">Servicios</a>
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#ubicacion">Ubicación</a>
          {hasContact ? <a href="#contacto">Contacto</a> : null}
          <GotoLink to="login">Iniciar sesión</GotoLink>
        </div>
        <span>{landing.footer.services}</span>
      </div>
    </section>
  );
}
