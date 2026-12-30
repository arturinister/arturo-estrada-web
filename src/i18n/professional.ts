
import type { Language } from "./ui";
import { profile } from "../data/profile";

const professionalCopy = {
  es: {
    services: {
      title: "Soluciones digitales a la medida",
      description:
        "Desarrollo de aplicaciones móviles y web adaptadas a las necesidades de cada proyecto, desde la idea inicial hasta su implementación."
    },

    projects: {
      title: "Proyectos destacados",
      description:
        "Una selección de proyectos que representan mi experiencia en desarrollo de aplicaciones móviles, integración de servicios y creación de productos digitales.",
      contribution: "Mi participación",
      result: "Resultado",
      viewProject: "Ver proyecto"
    },

    about: {
      eyebrow: "Perfil profesional",
      title: "Tecnología, experiencia",
      subtitle: "y visión de producto.",
      careerTitle: "Trayectoria profesional",

      biography: [
        `Soy ${profile.name}, Ingeniero de Sistemas Informáticos y desarrollador de software especializado en aplicaciones móviles.`,
        "Desde 2016 desarrollo productos para el ecosistema Apple, combinando experiencia técnica, creatividad y una visión orientada a las necesidades de los usuarios.",
        "Mi trayectoria incluye el desarrollo independiente de aplicaciones, proyectos institucionales, coordinación de equipos, investigación aplicada y docencia universitaria.",
        "Mi enfoque consiste en transformar requerimientos e ideas en soluciones digitales funcionales, mantenibles y orientadas a generar valor."
      ],

      highlights: [
        "Ingeniería y desarrollo de software",
        "Desarrollo de aplicaciones móviles",
        "Liderazgo y coordinación de equipos",
        "Docencia universitaria e investigación"
      ]
    },

    process: {
      title: "De la idea al producto",
      description:
        "Un enfoque estructurado que acompaña cada proyecto a lo largo de su ciclo de desarrollo."
    },

    contact: {
      title: "Construyamos algo",
      subtitle: "extraordinario.",
      description:
        "Si tienes una idea para una aplicación, necesitas una solución digital personalizada o deseas conversar sobre una colaboración profesional, estaré encantado de conocerte.",
      button: "Hablemos",
      email: "Correo electrónico",
      linkedin: "Conectar profesionalmente",
      github: "Explorar mi código",
      location: "Ubicación"
    }
  },

  en: {
    services: {
      title: "Custom digital solutions",
      description:
        "Mobile and web application development tailored to the needs of each project, from the initial idea to implementation."
    },

    projects: {
      title: "Featured projects",
      description:
        "A selection of projects showcasing my experience in mobile application development, service integration and digital product creation.",
      contribution: "My contribution",
      result: "Outcome",
      viewProject: "View project"
    },

    about: {
      eyebrow: "Professional profile",
      title: "Technology, experience",
      subtitle: "and product vision.",
      careerTitle: "Professional journey",

      biography: [
        `I'm ${profile.name}, a Computer Systems Engineer and software developer specializing in mobile applications.`,
        "Since 2016, I have developed products for the Apple ecosystem, combining technical expertise, creativity and a user-centered approach.",
        "My background includes independent application development, institutional projects, team coordination, applied research and university teaching.",
        "My approach is to transform requirements and ideas into functional, maintainable digital solutions that deliver value."
      ],

      highlights: [
        "Software engineering and development",
        "Mobile application development",
        "Team leadership and coordination",
        "University teaching and research"
      ]
    },

    process: {
      title: "From idea to product",
      description:
        "A structured approach that supports each project throughout its development lifecycle."
    },

    contact: {
      title: "Let's build something",
      subtitle: "extraordinary.",
      description:
        "Whether you have an app idea, need a custom digital solution or would like to discuss a professional collaboration, I'd love to hear from you.",
      button: "Let's talk",
      email: "Email",
      linkedin: "Connect with me",
      github: "Explore my code",
      location: "Location"
    }
  }
};

export function getProfessionalCopy(lang: Language) {
  return professionalCopy[lang];
}
