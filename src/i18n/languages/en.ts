import Key from "@i18n/i18nKey";
import type { Translation } from "@i18n/translation";

export const en: Translation = {
	[Key.home]: "Home",
	[Key.about]: "About",
	[Key.allPosts]: "All Posts",
	[Key.search]: "Search",

	[Key.notFound]: "Page not found",
	[Key.notFoundDescription]:
		"There is nothing at this address. The link may be mistyped, or the page has moved.",

	[Key.offline]: "You are offline",
	[Key.offlineDescription]:
		"The network is unavailable and this page is not cached yet. Retry once you are back online, or read a cached post below.",
	[Key.offlineRetry]: "Try again",
	[Key.offlineCachedPosts]: "Available offline",
	[Key.offlineCachedEmpty]:
		"No cached posts yet. Posts you visit while online will be saved for offline reading.",
	[Key.offlineCommentsUnavailable]:
		"Comments are unavailable offline. Refresh once you are back online.",

	[Key.pwaUpdateTitle]: "Update available",
	[Key.pwaUpdateDescription]:
		"New content is available. Refresh to load the latest version.",
	[Key.pwaUpdateRefresh]: "Refresh",
	[Key.pwaUpdateDismiss]: "Later",

	[Key.tags]: "Tags",
	[Key.categories]: "Categories",
	[Key.recentPosts]: "Recent Posts",

	[Key.comments]: "Comments",

	[Key.untitled]: "Untitled",
	[Key.uncategorized]: "Uncategorized",
	[Key.noTags]: "No Tags",

	[Key.wordCount]: "word",
	[Key.wordsCount]: "words",
	[Key.minuteCount]: "minute",
	[Key.minutesCount]: "minutes",
	[Key.postCount]: "post",
	[Key.postsCount]: "posts",

	[Key.themeColor]: "Theme Color",

	[Key.lightMode]: "Light",
	[Key.darkMode]: "Dark",
	[Key.systemMode]: "System",

	[Key.more]: "More",

	[Key.author]: "Author",
	[Key.publishedAt]: "Published at",
	[Key.license]: "License",
};
