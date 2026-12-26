
export interface Project {
  id: string;
  title: string;
  platform: string;
  status: string;
  description: string;
  contribution: string;
  result: string;
  technologies: string[];
  url?: string;
  linkLabel?: string;
}

export const projects: Project[] = [
  {
    id: "santa-ana",
    title: "Santa Ana en tus manos",
    platform: "Android",
    status: "Proyecto institucional · 2018",
    description:
      "Aplicación móvil orientada a la difusión del patrimonio cultural del Centro Histórico de Santa Ana.",
    contribution:
      "Participación en el desarrollo de la aplicación como parte de un proyecto de investigación de ITCA-FEPADE.",
    result:
      "Presentación y entrega oficial de la aplicación a la Alcaldía Municipal de Santa Ana en abril de 2018.",
    technologies: [
      "Android",
      "Realidad aumentada",
      "Investigación aplicada"
    ],
    url: "https://www.itca.edu.sv/2018/04/27/lanzamiento-entrega-la-alcaldia-municipal-la-aplicacion-santa-ana-tus-manos/",
    linkLabel: "Ver publicación institucional"
  },
  {
    id: "swapper",
    title: "Swapper",
    platform: "iOS",
    status: "Disponible en App Store",
    description:
      "Aplicación para crear y compartir stickers de burbujas de texto personalizadas mediante iMessage.",
    contribution:
      "Desarrollo del producto, sus funcionalidades de personalización y su integración con el ecosistema Apple.",
    result:
      "Producto publicado en App Store con funcionalidades de creación y almacenamiento de stickers.",
    technologies: [
      "iOS",
      "Swift",
      "iMessage",
      "App Store"
    ],
    url: "https://apps.apple.com/us/app/id1502290647",
    linkLabel: "Ver en App Store"
  },
  {
    id: "radio-mr-kaddesh",
    title: "Radio MR Kaddesh",
    platform: "Android",
    status: "Proyecto histórico · 2018",
    description:
      "Aplicación móvil desarrollada para Radio MR Kaddesh.",
    contribution:
      "Desarrollo de la aplicación Android e integración de un mecanismo de donaciones mediante PayPal.",
    result:
      "Implementación de una solución móvil con integración de servicios de pago.",
    technologies: [
      "Android",
      "PayPal",
      "Integración de servicios"
    ]
  },
  {
    id: "typepop",
    title: "TypePop",
    platform: "iOS",
    status: "En desarrollo",
    description:
      "Herramienta de creación de stickers de texto con opciones avanzadas de personalización visual y animaciones.",
    contribution:
      "Diseño y desarrollo del editor de texto, formas, estilos, animaciones y gestión de stickers favoritos.",
    result:
      "Implementación de una aplicación con extensión de iMessage para compartir los stickers creados.",
    technologies: [
      "iOS",
      "Swift",
      "Animaciones",
      "iMessage"
    ]
  },
  {
    id: "detalles-3d",
    title: "Detalles 3D",
    platform: "Web",
    status: "Proyecto web propio",
    description:
      "Sitio web orientado a la presentación de productos personalizados mediante impresión 3D.",
    contribution:
      "Desarrollo del sitio web y pruebas de integración de servicios de pago mediante Wompi.",
    result:
      "Presencia digital con dominio propio para la marca Detalles 3D.",
    technologies: [
      "Desarrollo web",
      "Comercio electrónico",
      "Integración de servicios"
    ],
    url: "https://www.detalles3d.com/",
    linkLabel: "Visitar sitio web"
  }
];
