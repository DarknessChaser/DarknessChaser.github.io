/// <reference lib="webworker" />
import { CacheableResponsePlugin } from "workbox-cacheable-response";
import { ExpirationPlugin } from "workbox-expiration";
import {
	cleanupOutdatedCaches,
	matchPrecache,
	type PrecacheEntry,
	precacheAndRoute,
} from "workbox-precaching";
import { registerRoute } from "workbox-routing";
import {
	CacheFirst,
	NetworkFirst,
	StaleWhileRevalidate,
} from "workbox-strategies";
import {
	PWA_ASSETS_CACHE,
	PWA_IMAGES_CACHE,
	PWA_OFFLINE_URL,
	PWA_PAGEFIND_CACHE,
	PWA_PAGES_CACHE,
} from "./constants/pwa";

declare let self: ServiceWorkerGlobalScope & {
	__WB_MANIFEST: Array<PrecacheEntry | string>;
};

const LEGACY_CACHES = ["precache-v1", "runtime"];

const EXCLUDED_HTML_PATHS = new Set([
	"/rss.xml",
	"/feed.xml",
	"/robots.txt",
	"/sw.js",
	"/manifest.webmanifest",
]);

const PAGEFIND_ENTRY_RE =
	/^\/pagefind\/(?:pagefind\.js|pagefind-entry\.json|wasm\.[^/]+\.pagefind)$/;

const stripQueryPlugin = {
	cacheKeyWillBeUsed: async ({ request }: { request: Request }) => {
		const reqUrl = new URL(request.url);
		return `${reqUrl.origin}${reqUrl.pathname}`;
	},
};

precacheAndRoute(self.__WB_MANIFEST);
cleanupOutdatedCaches();

self.addEventListener("message", (event) => {
	if (event.data && event.data.type === "SKIP_WAITING") {
		self.skipWaiting();
	}
});

self.addEventListener("activate", (event) => {
	event.waitUntil(
		Promise.all([
			caches
				.keys()
				.then((keys) =>
					Promise.all(
						keys
							.filter((key) => LEGACY_CACHES.includes(key))
							.map((key) => caches.delete(key)),
					),
				),
			self.clients.claim(),
		]),
	);
});

const pagesStrategy = new NetworkFirst({
	cacheName: PWA_PAGES_CACHE,
	networkTimeoutSeconds: 3,
	plugins: [
		stripQueryPlugin,
		new CacheableResponsePlugin({ statuses: [200] }),
		new ExpirationPlugin({
			maxEntries: 80,
			maxAgeSeconds: 30 * 24 * 60 * 60,
			purgeOnQuotaError: true,
		}),
	],
});

const isHtmlPageRequest = ({
	request,
	url,
}: {
	request: Request;
	url: URL;
}): boolean => {
	if (url.origin !== self.location.origin) return false;
	if (request.method !== "GET") return false;
	if (EXCLUDED_HTML_PATHS.has(url.pathname)) return false;
	if (url.pathname.startsWith("/sitemap")) return false;
	if (
		url.pathname.startsWith("/_astro/") ||
		url.pathname.startsWith("/pagefind/")
	) {
		return false;
	}
	if (request.mode === "navigate") return true;
	const accept = request.headers.get("accept") || "";
	return accept.includes("text/html");
};

registerRoute(isHtmlPageRequest, async (options) => {
	try {
		const response = await pagesStrategy.handle(options);
		if (response) return response;
	} catch {
		// 网络和缓存均未命中，继续回退到离线页面。
	}

	const offlineResponse = await matchPrecache(PWA_OFFLINE_URL);
	if (offlineResponse) return offlineResponse;

	return new Response("Offline", {
		status: 503,
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
});

// 带哈希的 Astro 脚本、样式和字体在不同构建版本间不会变化。
registerRoute(
	({ request, url }) =>
		url.origin === self.location.origin &&
		request.method === "GET" &&
		url.pathname.startsWith("/_astro/") &&
		/\.(?:js|css|woff2?|ttf|eot)$/.test(url.pathname),
	new CacheFirst({
		cacheName: PWA_ASSETS_CACHE,
		plugins: [
			new CacheableResponsePlugin({ statuses: [200] }),
			new ExpirationPlugin({
				maxEntries: 120,
				maxAgeSeconds: 90 * 24 * 60 * 60,
				purgeOnQuotaError: true,
			}),
		],
	}),
);

// 同源图片（文章媒体、横幅、头像、图标）。
registerRoute(
	({ request, url }) =>
		url.origin === self.location.origin &&
		request.method === "GET" &&
		(request.destination === "image" ||
			/\.(?:png|jpe?g|webp|avif|gif|svg|ico)$/.test(url.pathname)),
	new StaleWhileRevalidate({
		cacheName: PWA_IMAGES_CACHE,
		plugins: [
			new CacheableResponsePlugin({ statuses: [200] }),
			new ExpirationPlugin({
				maxEntries: 120,
				maxAgeSeconds: 30 * 24 * 60 * 60,
				purgeOnQuotaError: true,
			}),
		],
	}),
);

// 未带哈希的 Pagefind 入口：移除 ?ts= 查询参数，使离线首次启动时能匹配缓存条目，
// 并避免重复访问时淘汰真正的索引分块。
// 这里有意与下方带哈希分块的路由共用 PWA_PAGEFIND_CACHE：ExpirationPlugin 只会
// 清理它自身写入的条目，因此这些入口不会被淘汰，离线搜索也能正常工作。
registerRoute(
	({ request, url }) =>
		url.origin === self.location.origin &&
		request.method === "GET" &&
		PAGEFIND_ENTRY_RE.test(url.pathname),
	new NetworkFirst({
		cacheName: PWA_PAGEFIND_CACHE,
		networkTimeoutSeconds: 3,
		plugins: [
			stripQueryPlugin,
			new CacheableResponsePlugin({ statuses: [200] }),
		],
	}),
);

// 带哈希的 Pagefind 索引元数据、分片和片段不会变化。
registerRoute(
	({ request, url }) =>
		url.origin === self.location.origin &&
		request.method === "GET" &&
		url.pathname.startsWith("/pagefind/"),
	new CacheFirst({
		cacheName: PWA_PAGEFIND_CACHE,
		plugins: [
			new CacheableResponsePlugin({ statuses: [200] }),
			new ExpirationPlugin({
				maxEntries: 120,
				maxAgeSeconds: 14 * 24 * 60 * 60,
				purgeOnQuotaError: true,
			}),
		],
	}),
);

// 导航栏在导入 /pagefind/pagefind.js 前会先用 HEAD 请求探测该文件。
// 如果脚本已在缓存中，则离线时返回 200，确保搜索可用。
registerRoute(
	({ url }) =>
		url.origin === self.location.origin &&
		url.pathname.startsWith("/pagefind/"),
	async ({ request, url }) => {
		try {
			return await fetch(request);
		} catch {
			const cache = await caches.open(PWA_PAGEFIND_CACHE);
			const cached = await cache.match(`${url.origin}${url.pathname}`);
			if (cached) {
				return new Response(null, { status: 200 });
			}
			return new Response(null, { status: 503 });
		}
	},
	"HEAD",
);
