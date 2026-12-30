
import type { Language } from "./ui";

import {
  services,
  type Service
} from "../data/services";

import {
  projects,
  type Project
} from "../data/projects";

import {
  career,
  type CareerMilestone
} from "../data/experience";

import {
  workProcess,
  type ProcessStep
} from "../data/workProcess";

const englishServices: Record<
  string,
  Omit<Service, "id">
> = {
  ios: {
    title: "iOS Development",
    subtitle: "iPhone · iPad · iMessage",
    description:
      "Application development for the Apple ecosystem, focused on delivering intuitive, efficient and high-quality user experiences.",
    features: [
      "Native applications",
      "iMessage extensions",
      "Third-party service integration",
      "App Store publishing"
    ]
  },

  android: {
    title: "Android Development",
    subtitle: "Mobile applications",
    description:
      "Custom mobile solutions designed around the specific needs of each project and its users.",
    features: [
      "Custom applications",
      "Adaptive interfaces",
      "Third-party service integration",
      "Release preparation"
    ]
  },

  web: {
    title: "Web Applications",
    subtitle: "Custom digital solutions",
    description:
      "Web platforms designed to streamline processes, connect services and provide accessible experiences across devices.",
    features: [
      "Custom web applications",
      "Responsive design",
      "API integration",
      "Management tools"
    ]
  }
};

type ProjectTranslation = Pick<
  Project,
  | "status"
  | "description"
  | "contribution"
  | "result"
  | "technologies"
  | "linkLabel"
>;

const englishProjects: Record<
  string,
  ProjectTranslation
> = {
  "santa-ana": {
    status: "Institutional project · 2018",
    description:
      "A mobile application designed to promote the cultural heritage of Santa Ana's historic city center.",
    contribution:
      "Contributed to the application development as part of an ITCA-FEPADE research project.",
    result:
      "Officially presented and delivered to the Municipality of Santa Ana in April 2018.",
    technologies: [
      "Android",
      "Augmented reality",
      "Applied research"
    ],
    linkLabel: "View institutional announcement"
  },

  swapper: {
    status: "Available on the App Store",
    description:
      "An application for creating and sharing customized text bubble stickers through iMessage.",
    contribution:
      "Product development, customization features and integration with the Apple ecosystem.",
    result:
      "Published on the App Store with sticker creation and saving capabilities.",
    technologies: [
      "iOS",
      "Swift",
      "iMessage",
      "App Store"
    ],
    linkLabel: "View on the App Store"
  },

  "radio-mr-kaddesh": {
    status: "Past project · 2018",
    description:
      "A mobile application developed for Radio MR Kaddesh.",
    contribution:
      "Android application development and integration of PayPal donations.",
    result:
      "Implementation of a mobile solution with payment service integration.",
    technologies: [
      "Android",
      "PayPal",
      "Service integration"
    ]
  },

  typepop: {
    status: "In development",
    description:
      "A text sticker creation tool with advanced visual customization and animation options.",
    contribution:
      "Design and development of the text editor, shapes, styles, animations and favorite sticker management.",
    result:
      "Implementation of an application with an iMessage extension for sharing custom stickers.",
    technologies: [
      "iOS",
      "Swift",
      "Animations",
      "iMessage"
    ]
  },

  "detalles-3d": {
    status: "Independent web project",
    description:
      "A website showcasing personalized 3D-printed products.",
    contribution:
      "Website development and payment integration testing using Wompi.",
    result:
      "An online presence with a custom domain for the Detalles 3D brand.",
    technologies: [
      "Web development",
      "E-commerce",
      "Service integration"
    ],
    linkLabel: "Visit website"
  }
};


const englishCareer: Record<
  string,
  Pick<
    CareerMilestone,
    "period" | "title" | "description"
  >
> = {
  education: {
    period: "2009",
    title: "Computer Systems Engineering",
    description:
      "Professional education in engineering, software development and information technology."
  },

  research: {
    period: "2011 - 2018",
    title: "Teaching and applied research",
    description:
      "Experience as a lecturer and researcher, contributing to technology projects addressing real-world needs."
  },

  ios: {
    period: "Since 2016",
    title: "iOS application development",
    description:
      "Development, publishing and continuous improvement of independent digital products for the Apple ecosystem."
  },

  leadership: {
    period: "Since 2019",
    title: "Mobile development and team leadership",
    description:
      "Full-time independent application development and team coordination for the creation and evolution of digital products."
  }
};

const englishProcess: Record<
  string,
  Omit<ProcessStep, "id">
> = {
  discovery: {
    title: "Discovery",
    description:
      "Understand project needs, objectives and requirements to define the problem that needs to be solved."
  },

  planning: {
    title: "Planning and design",
    description:
      "Define features, architecture, technologies and user experience before implementation begins."
  },

  development: {
    title: "Development",
    description:
      "Build the solution through incremental development, prioritizing code quality and maintainability."
  },

  launch: {
    title: "Validation and launch",
    description:
      "Test the solution, verify requirements and prepare the application for release or deployment."
  },

  evolution: {
    title: "Continuous improvement",
    description:
      "Deliver enhancements, updates and new features according to the product's evolving needs."
  }
};


function localize<T extends { id: string }>(
  items: T[],
  translations: Record<string, Partial<T>>,
  lang: Language
): T[] {
  if (lang === "es") {
    return items;
  }

  return items.map((item) => {
    const translation = translations[item.id];

    if (!translation) {
      throw new Error(
        `Missing translation for: ${item.id}`
      );
    }

    return {
      ...item,
      ...translation
    };
  });
}

export function getServices(lang: Language) {
  return localize(
    services,
    englishServices,
    lang
  );
}

export function getProjects(lang: Language) {
  return localize(
    projects,
    englishProjects,
    lang
  );
}

export function getCareer(lang: Language) {
  return localize(
    career,
    englishCareer,
    lang
  );
}

export function getWorkProcess(lang: Language) {
  return localize(
    workProcess,
    englishProcess,
    lang
  );
}
