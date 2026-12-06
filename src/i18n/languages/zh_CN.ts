import Key from "@i18n/i18nKey";
import type { Translation } from "@i18n/translation";

export const zh_CN: Translation = {
	[Key.home]: "主页",
	[Key.about]: "关于",
	[Key.allPosts]: "全部文章",
	[Key.search]: "搜索",

	[Key.notFound]: "页面不存在",
	[Key.notFoundDescription]:
		"这个地址下没有内容，可能是链接写错了，也可能页面已经搬走了。",

	[Key.offline]: "当前处于离线状态",
	[Key.offlineDescription]:
		"网络暂时不可用，当前页面尚未缓存。联网后点击重试，或浏览下方已缓存的文章。",
	[Key.offlineRetry]: "重新尝试",
	[Key.offlineCachedPosts]: "可离线阅读的文章",
	[Key.offlineCachedEmpty]:
		"还没有已缓存的离线文章，联网浏览文章后会自动缓存到本地。",
	[Key.offlineCommentsUnavailable]:
		"离线模式下暂不可加载评论，联网后刷新即可查看。",

	[Key.pwaUpdateTitle]: "发现新版本",
	[Key.pwaUpdateDescription]: "站点内容已更新，刷新页面即可获取最新版本。",
	[Key.pwaUpdateRefresh]: "立即刷新",
	[Key.pwaUpdateDismiss]: "稍后",

	[Key.tags]: "标签",
	[Key.categories]: "分类",
	[Key.recentPosts]: "最新文章",

	[Key.comments]: "评论",

	[Key.untitled]: "无标题",
	[Key.uncategorized]: "未分类",
	[Key.noTags]: "无标签",

	[Key.wordCount]: "字",
	[Key.wordsCount]: "字",
	[Key.minuteCount]: "分钟",
	[Key.minutesCount]: "分钟",
	[Key.postCount]: "篇文章",
	[Key.postsCount]: "篇文章",

	[Key.themeColor]: "主题色",

	[Key.lightMode]: "亮色",
	[Key.darkMode]: "暗色",
	[Key.systemMode]: "跟随系统",

	[Key.more]: "更多",

	[Key.author]: "作者",
	[Key.publishedAt]: "发布于",
	[Key.license]: "许可协议",
};
