
export interface CareerMilestone {
    id: string;
  period: string;
  title: string;
  organization?: string;
  description: string;
}

export const career: CareerMilestone[] = [
  {
    id: "education",
    period: "2009",
    title: "Ingeniería de Sistemas Informáticos",
    organization: "Universidad de El Salvador",
    description:
      "Formación profesional en ingeniería, desarrollo de software y tecnologías de la información."
  },
  {
    id: "research",
    period: "2011 - 2018",
    title: "Docencia e investigación aplicada",
    organization: "ITCA-FEPADE",
    description:
      "Experiencia como profesor investigador y participación en proyectos tecnológicos orientados a necesidades reales."
  },
  {
    id: "ios",
    period: "Desde 2016",
    title: "Desarrollo de aplicaciones iOS",
    organization: "Independent Software Development",
    description:
      "Desarrollo, publicación y evolución de productos digitales propios para el ecosistema Apple."
  },
  {
    id: "leadership",
    period: "Desde 2019",
    title: "Desarrollo móvil y liderazgo de equipo",
    description:
      "Dedicación a tiempo completo al desarrollo independiente de aplicaciones y coordinación de un equipo de trabajo para la creación y evolución de productos digitales."
  }
];
