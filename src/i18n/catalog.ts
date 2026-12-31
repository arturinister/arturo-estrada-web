
import type { Language } from "./ui";
import { locales } from "./ui";

const catalogCopy = {
  es: {
    title: "Mis aplicaciones",

    description:
      "Explora mi catálogo de aplicaciones disponibles en App Store.",

    search: "Buscar aplicaciones",
    searchPlaceholder: "Nombre de la aplicación...",
    category: "Categoría",
    allCategories: "Todas",
    sortBy: "Ordenar por",

    latestReleases: "Últimos lanzamientos",
    recentlyUpdated: "Últimas actualizaciones",
    alphabetical: "Nombre A-Z",

    releaseDate: "Publicación",
    updatedDate: "Actualización",
    unavailable: "No disponible",

    download: "Descargar en App Store",
    loadMore: "Mostrar más aplicaciones",
    viewProfile: "Ver mi perfil en App Store",

    noResults: "No se encontraron aplicaciones.",

    note:
      "Catálogo basado en la disponibilidad de aplicaciones en App Store de Estados Unidos."
  },

  en: {
    title: "My apps",

    description:
      "Explore my catalog of applications available on the App Store.",

    search: "Search apps",
    searchPlaceholder: "Application name...",
    category: "Category",
    allCategories: "All categories",
    sortBy: "Sort by",

    latestReleases: "Latest releases",
    recentlyUpdated: "Recently updated",
    alphabetical: "Name A-Z",

    releaseDate: "Released",
    updatedDate: "Updated",
    unavailable: "Not available",

    download: "Download on the App Store",
    loadMore: "Show more apps",
    viewProfile: "View my App Store profile",

    noResults: "No apps found.",

    note:
      "Catalog based on app availability in the United States App Store."
  }
} as const;

export function getCatalogCopy(lang: Language) {
  return catalogCopy[lang];
}

export function formatAvailableApps(
  lang: Language,
  total: number
): string {
  const count = new Intl.NumberFormat(
    locales[lang]
  ).format(total);

  if (lang === "es") {
    return total === 1
      ? `${count} aplicación disponible`
      : `${count} aplicaciones disponibles`;
  }

  return total === 1
    ? `${count} app available`
    : `${count} apps available`;
}

export function formatCatalogResults(
  lang: Language,
  shown: number,
  total: number
): string {
  const t = getCatalogCopy(lang);

  if (total === 0) {
    return t.noResults;
  }

  const numberFormat = new Intl.NumberFormat(
    locales[lang]
  );

  const shownCount = numberFormat.format(shown);
  const totalCount = numberFormat.format(total);

  if (lang === "es") {
    const noun =
      total === 1 ? "aplicación" : "aplicaciones";

    return `Mostrando ${shownCount} de ${totalCount} ${noun}`;
  }

  const noun = total === 1 ? "app" : "apps";

  return `Showing ${shownCount} of ${totalCount} ${noun}`;
}

export function getDownloadLabel(
  lang: Language,
  appName: string
): string {
  return lang === "es"
    ? `Descargar ${appName} en App Store`
    : `Download ${appName} on the App Store`;
}

export function getCategoryLabel(
  category: string,
  lang: Language
): string {
  if (lang === "en") {
    return category;
  }

  const spanishCategories: Record<string, string> = {
    Stickers: "Stickers",
    Utilities: "Utilidades",
    Entertainment: "Entretenimiento",
    Productivity: "Productividad",
    Education: "Educación",
    Games: "Juegos",
    Business: "Negocios",
    Finance: "Finanzas",
    Lifestyle: "Estilo de vida",
    "Photo & Video": "Fotografía y video",
    "Social Networking": "Redes sociales",
    "Graphics & Design": "Gráficos y diseño"
  };

  return spanishCategories[category] || category;
}
