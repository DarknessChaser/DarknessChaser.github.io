import { PWA_OFFLINE_URL, PWA_PAGES_CACHE } from "@constants/pwa";

const POST_PATH_RE = /^\/(\d{4})\/(\d{2})\/(\d{2})\/(.+?)\/?$/;
// Legacy post URLs are meta-refresh pages generated from Astro's `redirects`;
// they match POST_PATH_RE and get cached when visited, but aren't posts.
const REDIRECT_PAGE_RE = /<meta\s+http-equiv="refresh"/i;

interface CachedPostItem {
	path: string;
	date: string;
	title: string;
}

function extractTitle(
	html: string,
	fallbackPath: string,
	suffix: string,
): string {
	const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
	if (!match) return decodeURIComponent(fallbackPath);
	const doc = new DOMParser().parseFromString(match[1], "text/html");
	const raw = (doc.documentElement.textContent || "").trim();
	if (!raw) return decodeURIComponent(fallbackPath);
	return suffix && raw.endsWith(suffix)
		? raw.slice(0, -suffix.length).trim()
		: raw;
}

export function clearSwupCache(): void {
	const swupInstance = window.swup as unknown as
		| { cache?: { clear?: () => void } }
		| undefined;
	swupInstance?.cache?.clear?.();
}

export async function initOfflinePage(): Promise<void> {
	const section = document.getElementById("offline-cached-section");
	const listEl = document.getElementById("offline-cached-list");
	const countEl = document.getElementById("offline-cached-count");
	const retryBtn = document.getElementById("offline-retry-btn");
	if (!section || !listEl) return;

	// Clear Swup's in-memory cache so returning online won't serve this fallback
	// under the URL that failed while offline.
	clearSwupCache();

	if (retryBtn && !retryBtn.dataset.bound) {
		retryBtn.dataset.bound = "true";
		retryBtn.addEventListener("click", () => {
			if (window.location.pathname === PWA_OFFLINE_URL) {
				window.location.href = "/";
			} else {
				window.location.reload();
			}
		});
	}

	const suffix = section.dataset.siteSuffix || "";
	const emptyText = section.dataset.emptyText || "";

	if (!("caches" in window)) {
		return;
	}

	try {
		const cache = await caches.open(PWA_PAGES_CACHE);
		const requests = await cache.keys();
		const posts: CachedPostItem[] = [];
		const seen = new Set<string>();

		for (const req of requests) {
			const reqUrl = new URL(req.url);
			const path = reqUrl.pathname;
			if (seen.has(path)) continue;
			const match = path.match(POST_PATH_RE);
			if (!match) continue;
			seen.add(path);

			const date = `${match[1]}-${match[2]}-${match[3]}`;
			let title = decodeURIComponent(match[4].replace(/\/$/, ""));
			try {
				const resp = await cache.match(req);
				if (resp) {
					const html = await resp.text();
					if (REDIRECT_PAGE_RE.test(html)) continue;
					title = extractTitle(html, title, suffix);
				}
			} catch {
				// Keep decoded slug fallback if response text cannot be read.
			}
			posts.push({ path, date, title });
		}

		posts.sort(
			(a, b) => b.date.localeCompare(a.date) || a.path.localeCompare(b.path),
		);

		listEl.replaceChildren();
		if (posts.length === 0) {
			const p = document.createElement("p");
			p.className = "text-sm text-50 py-2";
			p.textContent = emptyText;
			listEl.appendChild(p);
			countEl?.classList.add("hidden");
			return;
		}

		if (countEl) {
			countEl.textContent = String(posts.length);
			countEl.classList.remove("hidden");
		}

		const frag = document.createDocumentFragment();
		for (const post of posts) {
			const a = document.createElement("a");
			a.href = post.path;
			a.className =
				"group btn-plain !justify-start w-full rounded-lg px-3 py-2.5 text-left transition flex items-center gap-3";

			const dateSpan = document.createElement("span");
			dateSpan.className = "text-xs font-mono text-50 shrink-0 w-[5.5rem]";
			dateSpan.textContent = post.date;

			const titleSpan = document.createElement("span");
			titleSpan.className =
				"text-sm md:text-base font-medium text-75 group-hover:text-[var(--primary)] truncate transition";
			titleSpan.textContent = post.title;

			a.appendChild(dateSpan);
			a.appendChild(titleSpan);
			frag.appendChild(a);
		}
		listEl.appendChild(frag);
	} catch {
		// Leave the default empty state if Cache Storage is unavailable.
	}
}
