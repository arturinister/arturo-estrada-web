
export interface ProcessStep {
  id: string;
  title: string;
  description: string;
}

export const workProcess: ProcessStep[] = [
  {
    id: "discovery",
    title: "Descubrimiento",
    description:
      "Comprender las necesidades, objetivos y requerimientos del proyecto para definir el problema que debemos resolver."
  },
  {
    id: "planning",
    title: "Planificación y diseño",
    description:
      "Definir funcionalidades, arquitectura, tecnologías y experiencia de usuario antes de iniciar la implementación."
  },
  {
    id: "development",
    title: "Desarrollo",
    description:
      "Construir la solución mediante implementaciones progresivas, priorizando la calidad y el mantenimiento del código."
  },
  {
    id: "launch",
    title: "Validación y lanzamiento",
    description:
      "Realizar pruebas, verificar los requerimientos y preparar la aplicación para su publicación o implementación."
  },
  {
    id: "evolution",
    title: "Evolución",
    description:
      "Incorporar mejoras, actualizaciones y nuevas funcionalidades según las necesidades del producto."
  }
];
