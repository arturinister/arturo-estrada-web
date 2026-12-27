
export type Language = "es" | "en";

export const locales = {
  es: "es-SV",
  en: "en-US"
} as const;

export const ui = {
  es: {
    seo: {
      description:
        "Desarrollo profesional de aplicaciones iOS, Android y soluciones web a la medida."
    },

    nav: {
      home: "Inicio",
      experience: "Experiencia",
      services: "Servicios",
      projects: "Proyectos",
      apps: "Aplicaciones",
      about: "Sobre mí",
      contact: "Contacto",
      label: "Navegación principal"
    },

    hero: {
      title: "Ingeniería de software.",
      subtitle: "Experiencias digitales.",
      description:
        "Desarrollo aplicaciones para iOS, Android y plataformas web a la medida, combinando tecnología, experiencia y diseño.",
      contactButton: "Hablemos de tu proyecto",
      portfolioButton: "Explorar mis aplicaciones"
    },

    stats: {
      title: "Experiencia demostrada en cifras",
      subtitle:
        "Productos digitales con alcance internacional.",
      publishedApps: "Aplicaciones iOS publicadas",
      downloads: "Descargas acumuladas",
      countries: "Países y regiones alcanzados",
      since: "Desarrollando para iOS desde",
      note:
        "Cifras históricas acumuladas de mi trayectoria como desarrollador independiente."
    },

    footer: {
      navigation: "Navegación del pie de página",
      home: "Ir al inicio",
      copyright: "Todos los derechos reservados.",
      backToTop: "Volver al inicio"
    }
  },

  en: {
    seo: {
      description:
        "Professional iOS, Android and custom web application development."
    },

    nav: {
      home: "Home",
      experience: "Experience",
      services: "Services",
      projects: "Projects",
      apps: "Apps",
      about: "About",
      contact: "Contact",
      label: "Main navigation"
    },

    hero: {
      title: "Software engineering.",
      subtitle: "Digital experiences.",
      description:
        "I develop iOS, Android and custom web applications, combining technology, experience and design.",
      contactButton: "Let's discuss your project",
      portfolioButton: "Explore my apps"
    },

    stats: {
      title: "Experience backed by results",
      subtitle:
        "Digital products with a global reach.",
      publishedApps: "Published iOS apps",
      downloads: "Total app downloads",
      countries: "Countries and regions reached",
      since: "Developing for iOS since",
      note:
        "Cumulative historical figures from my career as an independent developer."
    },

    footer: {
      navigation: "Footer navigation",
      home: "Go to homepage",
      copyright: "All rights reserved.",
      backToTop: "Back to top"
    }
  }
} as const;

export function getTranslations(lang: Language) {
  return ui[lang];
}
