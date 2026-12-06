import Key from "../i18nKey";
import type { Translation } from "../translation";

export const es: Translation = {
	[Key.home]: "Inicio",
	[Key.about]: "Sobre mí",
	[Key.allPosts]: "Todas las entradas",
	[Key.search]: "Buscar",

	[Key.notFound]: "Página no encontrada",
	[Key.notFoundDescription]:
		"No hay nada en esta dirección. Puede que el enlace esté mal escrito o que la página se haya movido.",

	[Key.offline]: "Sin conexión",
	[Key.offlineDescription]:
		"La red no está disponible y esta página aún no está en caché. Vuelve a intentarlo cuando tengas conexión o lee una entrada guardada abajo.",
	[Key.offlineRetry]: "Reintentar",
	[Key.offlineCachedPosts]: "Disponible sin conexión",
	[Key.offlineCachedEmpty]:
		"Aún no hay entradas guardadas. Las entradas que visites con conexión se guardarán para leer sin conexión.",
	[Key.offlineCommentsUnavailable]:
		"Los comentarios no están disponibles sin conexión. Actualiza cuando recuperes la conexión.",

	[Key.pwaUpdateTitle]: "Actualización disponible",
	[Key.pwaUpdateDescription]:
		"Hay contenido nuevo disponible. Actualiza la página para cargar la última versión.",
	[Key.pwaUpdateRefresh]: "Actualizar",
	[Key.pwaUpdateDismiss]: "Más tarde",

	[Key.tags]: "Etiquetas",
	[Key.categories]: "Categorías",
	[Key.recentPosts]: "Publicaciones recientes",

	[Key.comments]: "Comentarios",

	[Key.untitled]: "Sin título",
	[Key.uncategorized]: "Sin categoría",
	[Key.noTags]: "Sin etiquetas",

	[Key.wordCount]: "palabra",
	[Key.wordsCount]: "palabras",
	[Key.minuteCount]: "minuto",
	[Key.minutesCount]: "minutos",
	[Key.postCount]: "publicación",
	[Key.postsCount]: "publicaciones",

	[Key.themeColor]: "Color del tema",

	[Key.lightMode]: "Claro",
	[Key.darkMode]: "Oscuro",
	[Key.systemMode]: "Sistema",

	[Key.more]: "Más",

	[Key.author]: "Autor",
	[Key.publishedAt]: "Publicado el",
	[Key.license]: "Licencia",
};
