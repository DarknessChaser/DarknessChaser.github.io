import Key from "../i18nKey";
import type { Translation } from "../translation";

export const ja: Translation = {
	[Key.home]: "Home",
	[Key.about]: "About",
	[Key.allPosts]: "すべての記事",
	[Key.search]: "検索",

	[Key.notFound]: "ページが見つかりません",
	[Key.notFoundDescription]:
		"このアドレスにページはありません。リンクが間違っているか、ページが移動した可能性があります。",

	[Key.offline]: "オフラインです",
	[Key.offlineDescription]:
		"ネットワークに接続されておらず、このページはまだキャッシュされていません。再接続後に再試行するか、下のキャッシュ済み記事をご覧ください。",
	[Key.offlineRetry]: "再試行",
	[Key.offlineCachedPosts]: "オフラインで読める記事",
	[Key.offlineCachedEmpty]:
		"キャッシュ済みの記事はまだありません。オンラインで記事を読むと自動で保存されます。",
	[Key.offlineCommentsUnavailable]:
		"オフラインではコメントを読み込めません。オンラインに戻ってから再読み込みしてください。",

	[Key.pwaUpdateTitle]: "新しいバージョンがあります",
	[Key.pwaUpdateDescription]:
		"サイトが更新されました。再読み込みすると最新版が表示されます。",
	[Key.pwaUpdateRefresh]: "今すぐ更新",
	[Key.pwaUpdateDismiss]: "あとで",

	[Key.tags]: "タグ",
	[Key.categories]: "カテゴリ",
	[Key.recentPosts]: "最近の投稿",

	[Key.comments]: "コメント",

	[Key.untitled]: "タイトルなし",
	[Key.uncategorized]: "カテゴリなし",
	[Key.noTags]: "タグなし",

	[Key.wordCount]: "文字",
	[Key.wordsCount]: "文字",
	[Key.minuteCount]: "分",
	[Key.minutesCount]: "分",
	[Key.postCount]: "件の投稿",
	[Key.postsCount]: "件の投稿",

	[Key.themeColor]: "テーマカラー",

	[Key.lightMode]: "ライト",
	[Key.darkMode]: "ダーク",
	[Key.systemMode]: "システム",

	[Key.more]: "もっと",

	[Key.author]: "作者",
	[Key.publishedAt]: "公開日",
	[Key.license]: "ライセンス",
};
