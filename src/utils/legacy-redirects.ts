import fs from "node:fs";
import path from "node:path";

// Jekyll 3 built the old site's post URLs (/:year/:month/:day/:title/) by
// running each filename through Utils.slugify(mode: "pretty", cased: true):
// every run of characters outside this set became "-", then a leading or
// trailing "-" was dropped. Posts whose filenames contain spaces or full-width
// punctuation therefore had different URLs on the old site.
const JEKYLL_PRETTY_DISALLOWED = /[^\p{M}\p{L}\p{Nd}._~!$&'()+,;=@]+/gu;

export function jekyllSlug(name: string): string {
	return name.replace(JEKYLL_PRETTY_DISALLOWED, "-").replace(/^-|-$/g, "");
}

// Post URLs used by this Astro site before the posts were renamed.
const renamedPosts: Record<string, string> = {
	"2018/04/12/快速搭建私有网盘！Caddy+AriaNG+Aria2配置HTTPS离线下载网盘 ":
		"2018/04/12/快速搭建私有网盘！Caddy+AriaNG+Aria2配置HTTPS离线下载网盘",
	"2019/05/22/一个移动端模态框滚动穿透的解决方案 ":
		"2019/05/22/一个移动端模态框滚动穿透的解决方案",
};

/**
 * Redirects from every legacy post URL that differs from the post's current
 * URL, for Astro's `redirects` option. Post ids are their path under postsDir
 * without the extension, matching src/content.config.ts.
 */
export function legacyPostRedirects(postsDir: string): Record<string, string> {
	const ids = fs
		.readdirSync(postsDir, { recursive: true, encoding: "utf8" })
		.filter((file) => file.endsWith(".md"))
		.map((file) => file.replace(/\\/g, "/").replace(/\.md$/, ""));
	const existing = new Set(ids);

	const redirects: Record<string, string> = {};
	const add = (from: string, to: string) => {
		if (from !== to && !existing.has(from)) {
			redirects[`/${from}/`] = `/${to}/`;
		}
	};

	for (const id of ids) {
		add(`${path.posix.dirname(id)}/${jekyllSlug(path.posix.basename(id))}`, id);
	}
	for (const [from, to] of Object.entries(renamedPosts)) {
		if (existing.has(to)) add(from, to);
	}
	return redirects;
}
