import Key from "../i18nKey";
import type { Translation } from "../translation";

export const tr: Translation = {
	[Key.home]: "Anasayfa",
	[Key.about]: "Hakkında",
	[Key.allPosts]: "Tüm Yazılar",
	[Key.search]: "Ara",

	[Key.notFound]: "Sayfa bulunamadı",
	[Key.notFoundDescription]:
		"Bu adreste hiçbir şey yok. Bağlantı yanlış yazılmış veya sayfa taşınmış olabilir.",

	[Key.offline]: "Çevrimdışısınız",
	[Key.offlineDescription]:
		"Ağ kullanılamıyor ve bu sayfa henüz önbelleğe alınmadı. Çevrimiçi olduğunuzda yeniden deneyin veya aşağıda önbelleğe alınan yazıları okuyun.",
	[Key.offlineRetry]: "Tekrar dene",
	[Key.offlineCachedPosts]: "Çevrimdışı okunabilir yazılar",
	[Key.offlineCachedEmpty]:
		"Henüz önbelleğe alınmış yazı yok. Çevrimiçi okuduğunuz yazılar otomatik olarak kaydedilir.",
	[Key.offlineCommentsUnavailable]:
		"Çevrimdışı modda yorumlar yüklenemez. Bağlandığınızda sayfayı yenileyin.",

	[Key.pwaUpdateTitle]: "Güncelleme mevcut",
	[Key.pwaUpdateDescription]:
		"Yeni içerik mevcut. En son sürümü yüklemek için sayfayı yenileyin.",
	[Key.pwaUpdateRefresh]: "Yenile",
	[Key.pwaUpdateDismiss]: "Sonra",

	[Key.tags]: "Taglar",
	[Key.categories]: "Katagoriler",
	[Key.recentPosts]: "Son Paylaşımlar",

	[Key.comments]: "Yorumlar",

	[Key.untitled]: "Başlıksız",
	[Key.uncategorized]: "Katagorisiz",
	[Key.noTags]: "Tag Bulunamadı",

	[Key.wordCount]: "kelime",
	[Key.wordsCount]: "kelime",
	[Key.minuteCount]: "dakika",
	[Key.minutesCount]: "dakika",
	[Key.postCount]: "gönderi",
	[Key.postsCount]: "gönderiler",

	[Key.themeColor]: "Tema Rengi",

	[Key.lightMode]: "Aydınlık",
	[Key.darkMode]: "Koyu",
	[Key.systemMode]: "Sistem",

	[Key.more]: "Daha Fazla",

	[Key.author]: "Yazar",
	[Key.publishedAt]: "Yayınlanma:",
	[Key.license]: "Lisans",
};
