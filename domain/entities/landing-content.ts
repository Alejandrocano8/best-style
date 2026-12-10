export type LandingService = {
  id: string;
  name: string;
  tagline: string;
  category: string;
  icon: string;
  price: number;
  priceNote: string;
  durationMinutes: number;
  description: string;
  features: string[];
  imageUrl: string;
  imageAlt: string;
  popular: boolean;
};

export type LandingHero = {
  pill: string;
  title: string;
  highlight: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  badgeText: string;
};

export type LandingTrust = {
  servicesValue: string;
  servicesLabel: string;
  petsValue: string;
  petsLabel: string;
  ratingValue: string;
  ratingLabel: string;
  cityValue: string;
  cityLabel: string;
};

export type LandingLocation = {
  pill: string;
  title: string;
  intro: string;
  address: string;
  hours: string;
  booking: string;
  mapUrl: string;
};

export type LandingContact = {
  phone: string;
  whatsapp: string;
  email: string;
  instagram: string;
};

export type LandingQuote = {
  text: string;
  author: string;
  chips: string[];
};

export type LandingCta = {
  title: string;
  description: string;
};

export type LandingFooter = {
  note: string;
  services: string;
};

export type LandingContent = {
  brandName: string;
  brandSubtitle: string;
  hero: LandingHero;
  trust: LandingTrust;
  services: LandingService[];
  location: LandingLocation;
  contact: LandingContact;
  quote: LandingQuote;
  cta: LandingCta;
  footer: LandingFooter;
};

export const DEFAULT_LANDING_CONTENT: LandingContent = {
  brandName: "Best Style",
  brandSubtitle: "Estética Veterinaria",
  hero: {
    pill: "Estética veterinaria de alta gama en Pradera",
    title: "Estética y bienestar de primer nivel para tu mascota.",
    highlight: "de primer nivel",
    description:
      "Best Style organiza en un solo lugar el registro de tu mascota, sus citas y su historial completo de atención — sin filas, sin llamadas y con horarios puntuales.",
    imageUrl:
      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Mascota feliz y consentida en Best Style",
    badgeText: "4.9 / 5 · Máxima satisfacción",
  },
  trust: {
    servicesValue: "3",
    servicesLabel: "Servicios especializados",
    petsValue: "+500",
    petsLabel: "Mascotas atendidas",
    ratingValue: "4.9",
    ratingLabel: "Calificación de clientes",
    cityValue: "Pradera",
    cityLabel: "Valle del Cauca",
  },
  services: [
    {
      id: "bano",
      name: "Baño Completo & Spa",
      tagline: "Higiene profunda y bienestar relajante",
      category: "Higiene & Cuidado",
      icon: "bath",
      price: 25000,
      priceNote: "Desde",
      durationMinutes: 45,
      description:
        "Baño con agua a temperatura controlada, productos hipoalergénicos, secado suave y cepillado según el tipo de manto.",
      features: [
        "Champú hipoalergénico dermatológico y bálsamo hidratante",
        "Secado profesional con temperatura regulada y cepillado anti-nudos",
        "Limpieza y desinfección suave de almohadillas plantares",
        "Perfume relajante y revisión preventiva básica de piel y pelaje",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Mascota disfrutando de un baño relajante en Best Style",
      popular: true,
    },
    {
      id: "corte",
      name: "Corte de Pelo & Estilismo",
      tagline: "Técnica profesional adaptada a cada raza",
      category: "Estética Canina",
      icon: "scissors",
      price: 35000,
      priceNote: "Desde",
      durationMinutes: 60,
      description:
        "Corte especializado a máquina y tijera adaptado a la morfología, raza y preferencia del propietario con máxima delicadeza.",
      features: [
        "Corte higiénico o de raza personalizado según tu indicación",
        "Deslanado técnico y retiro cuidadoso de nudos sin maltratar la piel",
        "Perfilado estético a tijera en patitas, orejas y contorno facial",
        "Despeje higiénico de lagrimales y acabado suave y uniforme",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Corte y peinado canino profesional en Best Style",
      popular: false,
    },
    {
      id: "oidos",
      name: "Limpieza de Oídos & Cuidados",
      tagline: "Salud auditiva y prevención de infecciones",
      category: "Salud Preventiva",
      icon: "ear",
      price: 15000,
      priceNote: "Desde",
      durationMinutes: 20,
      description:
        "Limpieza preventiva e indolora con solución antiséptica para retirar cerumen, humedad y prevenir otitis o molestias.",
      features: [
        "Aplicación de solución ótica antiséptica y calmante veterinaria",
        "Extracción delicada de cerumen acumulado y polvo del canal exterior",
        "Retiro preventivo de exceso de vellosidad sin dolor ni irritación",
        "Secado cuidadoso para evitar proliferación de bacterias u hongos",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Cuidado y limpieza de oídos para mascota en Best Style",
      popular: false,
    },
  ],
  location: {
    pill: "Visítanos en Pradera",
    title: "Ubicación y Atención",
    intro:
      "Estamos ubicados en una zona accesible de Pradera para mayor tranquilidad tuya y de tu mascota.",
    address:
      "Ubicados en el barrio Bosques de La Pradera, Pradera, Valle del Cauca, diagonal a la Ferretería Lucio.",
    hours: "Lunes a Sábado: 8:00 AM – 6:00 PM (Servicio con cita previa confirmada).",
    booking: "Plataforma disponible 24/7 para reservar tu turno sin llamadas ni esperas.",
    mapUrl: "",
  },
  contact: {
    phone: "",
    whatsapp: "",
    email: "",
    instagram: "",
  },
  quote: {
    text: "Antes perdíamos el hilo del historial y citas de cada mascota. Ahora todo queda registrado en un mismo lugar y podemos consultarlo en segundos para brindar la mejor atención.",
    author: "— Equipo Profesional de Best Style",
    chips: [
      "Productos hipoalergénicos certificados",
      "Instrumental esterilizado y seguro",
      "Trato cariñoso y sin estrés",
    ],
  },
  cta: {
    title: "Tu mascota merece un cuidado sin contratiempos",
    description:
      "Únete a más de 500 familias que confían en Best Style para el bienestar, higiene y estética de sus consentidos.",
  },
  footer: {
    note: "© 2026 Best Style — Pradera, Valle del Cauca",
    services: "Baño · Corte de pelo · Limpieza de oídos",
  },
};

type Dict = Record<string, unknown>;

function isDict(value: unknown): value is Dict {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown, fallback: string): string {
  return typeof value === "string" ? value : fallback;
}

function asNumber(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function asBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function asStringArray(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) return fallback;
  return value.filter((item): item is string => typeof item === "string");
}

function asDict(value: unknown): Dict {
  return isDict(value) ? value : {};
}

function normalizeService(value: unknown, index: number): LandingService {
  const service = asDict(value);

  return {
    id: asString(service.id, `servicio-${index + 1}`),
    name: asString(service.name, `Servicio ${index + 1}`),
    tagline: asString(service.tagline, ""),
    category: asString(service.category, ""),
    icon: asString(service.icon, "sparkles"),
    price: asNumber(service.price, 0),
    priceNote: asString(service.priceNote, "Desde"),
    durationMinutes: asNumber(service.durationMinutes, 30),
    description: asString(service.description, ""),
    features: asStringArray(service.features, []),
    imageUrl: asString(service.imageUrl, ""),
    imageAlt: asString(service.imageAlt, ""),
    popular: asBoolean(service.popular, false),
  };
}

export function normalizeLandingContent(value: unknown): LandingContent {
  const fallback = DEFAULT_LANDING_CONTENT;
  const root = asDict(value);
  const hero = asDict(root.hero);
  const trust = asDict(root.trust);
  const location = asDict(root.location);
  const contact = asDict(root.contact);
  const quote = asDict(root.quote);
  const cta = asDict(root.cta);
  const footer = asDict(root.footer);

  const services = Array.isArray(root.services)
    ? root.services.map(normalizeService)
    : fallback.services;

  return {
    brandName: asString(root.brandName, fallback.brandName),
    brandSubtitle: asString(root.brandSubtitle, fallback.brandSubtitle),
    hero: {
      pill: asString(hero.pill, fallback.hero.pill),
      title: asString(hero.title, fallback.hero.title),
      highlight: asString(hero.highlight, fallback.hero.highlight),
      description: asString(hero.description, fallback.hero.description),
      imageUrl: asString(hero.imageUrl, fallback.hero.imageUrl),
      imageAlt: asString(hero.imageAlt, fallback.hero.imageAlt),
      badgeText: asString(hero.badgeText, fallback.hero.badgeText),
    },
    trust: {
      servicesValue: asString(trust.servicesValue, fallback.trust.servicesValue),
      servicesLabel: asString(trust.servicesLabel, fallback.trust.servicesLabel),
      petsValue: asString(trust.petsValue, fallback.trust.petsValue),
      petsLabel: asString(trust.petsLabel, fallback.trust.petsLabel),
      ratingValue: asString(trust.ratingValue, fallback.trust.ratingValue),
      ratingLabel: asString(trust.ratingLabel, fallback.trust.ratingLabel),
      cityValue: asString(trust.cityValue, fallback.trust.cityValue),
      cityLabel: asString(trust.cityLabel, fallback.trust.cityLabel),
    },
    services,
    location: {
      pill: asString(location.pill, fallback.location.pill),
      title: asString(location.title, fallback.location.title),
      intro: asString(location.intro, fallback.location.intro),
      address: asString(location.address, fallback.location.address),
      hours: asString(location.hours, fallback.location.hours),
      booking: asString(location.booking, fallback.location.booking),
      mapUrl: asString(location.mapUrl, fallback.location.mapUrl),
    },
    contact: {
      phone: asString(contact.phone, fallback.contact.phone),
      whatsapp: asString(contact.whatsapp, fallback.contact.whatsapp),
      email: asString(contact.email, fallback.contact.email),
      instagram: asString(contact.instagram, fallback.contact.instagram),
    },
    quote: {
      text: asString(quote.text, fallback.quote.text),
      author: asString(quote.author, fallback.quote.author),
      chips: asStringArray(quote.chips, fallback.quote.chips),
    },
    cta: {
      title: asString(cta.title, fallback.cta.title),
      description: asString(cta.description, fallback.cta.description),
    },
    footer: {
      note: asString(footer.note, fallback.footer.note),
      services: asString(footer.services, fallback.footer.services),
    },
  };
}
