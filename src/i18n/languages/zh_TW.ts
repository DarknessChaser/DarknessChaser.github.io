import Key from "../i18nKey";
import type { Translation } from "../translation";

export const zh_TW: Translation = {
	[Key.home]: "首頁",
	[Key.about]: "關於",
	[Key.allPosts]: "全部文章",
	[Key.search]: "搜尋",

	[Key.notFound]: "頁面不存在",
	[Key.notFoundDescription]:
		"這個位址下沒有內容，可能是連結寫錯了，也可能頁面已經搬走了。",

	[Key.offline]: "目前處於離線狀態",
	[Key.offlineDescription]:
		"網路暫時無法使用，此頁面尚未快取。連線後點擊重試，或瀏覽下方已快取的文章。",
	[Key.offlineRetry]: "重新嘗試",
	[Key.offlineCachedPosts]: "可離線閱讀的文章",
	[Key.offlineCachedEmpty]:
		"尚未有已快取的離線文章，連線瀏覽文章後會自動快取至本機。",
	[Key.offlineCommentsUnavailable]:
		"離線模式下暫時無法載入評論，連線後重新整理即可查看。",

	[Key.pwaUpdateTitle]: "發現新版本",
	[Key.pwaUpdateDescription]: "網站內容已更新，重新整理頁面即可取得最新版本。",
	[Key.pwaUpdateRefresh]: "立即重新整理",
	[Key.pwaUpdateDismiss]: "稍後",

	[Key.tags]: "標籤",
	[Key.categories]: "分類",
	[Key.recentPosts]: "最新文章",

	[Key.comments]: "評論",

	[Key.untitled]: "無標題",
	[Key.uncategorized]: "未分類",
	[Key.noTags]: "無標籤",

	[Key.wordCount]: "字",
	[Key.wordsCount]: "字",
	[Key.minuteCount]: "分鐘",
	[Key.minutesCount]: "分鐘",
	[Key.postCount]: "篇文章",
	[Key.postsCount]: "篇文章",

	[Key.themeColor]: "主題色",

	[Key.lightMode]: "亮色",
	[Key.darkMode]: "暗色",
	[Key.systemMode]: "跟隨系統",

	[Key.more]: "更多",

	[Key.author]: "作者",
	[Key.publishedAt]: "發佈於",
	[Key.license]: "許可協議",
};
