
export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: "ios",
    title: "Desarrollo iOS",
    subtitle: "iPhone · iPad · iMessage",
    description:
      "Desarrollo de aplicaciones para el ecosistema Apple, enfocadas en ofrecer experiencias intuitivas, eficientes y de calidad.",
    features: [
      "Aplicaciones nativas",
      "Extensiones de iMessage",
      "Integración de servicios externos",
      "Publicación en App Store"
    ]
  },
  {
    id: "android",
    title: "Desarrollo Android",
    subtitle: "Aplicaciones móviles",
    description:
      "Soluciones móviles personalizadas, diseñadas para responder a las necesidades de cada proyecto y sus usuarios.",
    features: [
      "Aplicaciones a la medida",
      "Interfaces adaptables",
      "Integración de servicios externos",
      "Preparación para publicación"
    ]
  },
  {
    id: "web",
    title: "Aplicaciones web",
    subtitle: "Soluciones digitales a la medida",
    description:
      "Desarrollo de plataformas web que faciliten procesos, conecten servicios y proporcionen experiencias accesibles desde diferentes dispositivos.",
    features: [
      "Aplicaciones web personalizadas",
      "Diseño responsive",
      "Integración con APIs",
      "Herramientas de gestión"
    ]
  }
];
