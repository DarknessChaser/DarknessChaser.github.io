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
		// Network and cache both missed — fall through to offline page.
	}

	const offlineResponse = await matchPrecache(PWA_OFFLINE_URL);
	if (offlineResponse) return offlineResponse;

	return new Response("Offline", {
		status: 503,
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
});

// Hashed Astro scripts, styles, and fonts are immutable across builds.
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

// Same-origin images (post media, banner, avatar, icons).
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

// Unhashed Pagefind entrypoints: strip ?ts= query so offline cold-starts match
// the cached entry and repeated visits never evict real index chunks.
// Shares PWA_PAGEFIND_CACHE with the hashed-chunk route below on purpose: its
// ExpirationPlugin only expires entries it wrote itself, so these entrypoints
// are never evicted and offline search keeps working.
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

// Hashed Pagefind index metadata, shards, and fragments are immutable.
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

// Navbar probes /pagefind/pagefind.js with HEAD before importing it.
// Respond 200 offline when the script is already cached so offline search works.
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
