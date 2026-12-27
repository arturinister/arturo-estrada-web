
export interface ProcessStep {
  title: string;
  description: string;
}

export const workProcess: ProcessStep[] = [
  {
    title: "Descubrimiento",
    description:
      "Comprender las necesidades, objetivos y requerimientos del proyecto para definir el problema que debemos resolver."
  },
  {
    title: "Planificación y diseño",
    description:
      "Definir funcionalidades, arquitectura, tecnologías y experiencia de usuario antes de iniciar la implementación."
  },
  {
    title: "Desarrollo",
    description:
      "Construir la solución mediante implementaciones progresivas, priorizando la calidad y el mantenimiento del código."
  },
  {
    title: "Validación y lanzamiento",
    description:
      "Realizar pruebas, verificar los requerimientos y preparar la aplicación para su publicación o implementación."
  },
  {
    title: "Evolución",
    description:
      "Incorporar mejoras, actualizaciones y nuevas funcionalidades según las necesidades del producto."
  }
];
