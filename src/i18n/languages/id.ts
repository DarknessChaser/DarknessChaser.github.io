import Key from "../i18nKey";
import type { Translation } from "../translation";

export const id: Translation = {
	[Key.home]: "Beranda",
	[Key.about]: "Tentang",
	[Key.allPosts]: "Semua Postingan",
	[Key.search]: "Cari",

	[Key.notFound]: "Halaman tidak ditemukan",
	[Key.notFoundDescription]:
		"Tidak ada apa pun di alamat ini. Tautannya mungkin salah ketik atau halamannya sudah dipindahkan.",

	[Key.offline]: "Anda sedang offline",
	[Key.offlineDescription]:
		"Jaringan tidak tersedia dan halaman ini belum tersimpan di cache. Coba lagi saat online, atau baca artikel tersimpan di bawah.",
	[Key.offlineRetry]: "Coba lagi",
	[Key.offlineCachedPosts]: "Tersedia secara offline",
	[Key.offlineCachedEmpty]:
		"Belum ada artikel yang tersimpan. Artikel yang Anda buka saat online akan disimpan otomatis.",
	[Key.offlineCommentsUnavailable]:
		"Komentar tidak tersedia saat offline. Muat ulang saat Anda kembali online.",

	[Key.pwaUpdateTitle]: "Pembaruan tersedia",
	[Key.pwaUpdateDescription]:
		"Konten baru tersedia. Muat ulang halaman untuk versi terbaru.",
	[Key.pwaUpdateRefresh]: "Muat ulang",
	[Key.pwaUpdateDismiss]: "Nanti",

	[Key.tags]: "Tag",
	[Key.categories]: "Kategori",
	[Key.recentPosts]: "Postingan Terbaru",

	[Key.comments]: "Komentar",

	[Key.untitled]: "Tanpa Judul",
	[Key.uncategorized]: "Tanpa Kategori",
	[Key.noTags]: "Tanpa Tag",

	[Key.wordCount]: "kata",
	[Key.wordsCount]: "kata",
	[Key.minuteCount]: "menit",
	[Key.minutesCount]: "menit",
	[Key.postCount]: "postingan",
	[Key.postsCount]: "postingan",

	[Key.themeColor]: "Warna Tema",

	[Key.lightMode]: "Terang",
	[Key.darkMode]: "Gelap",
	[Key.systemMode]: "Sistem",

	[Key.more]: "Lainnya",

	[Key.author]: "Penulis",
	[Key.publishedAt]: "Diterbitkan pada",
	[Key.license]: "Lisensi",
};
