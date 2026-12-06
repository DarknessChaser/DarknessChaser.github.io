import fs from "node:fs";
import path from "node:path";

// Jekyll 3 会将文件名传入 Utils.slugify(mode: "pretty", cased: true)，
// 以此生成旧站的文章 URL（/:year/:month/:day/:title/）：
// 不属于以下字符集的连续字符会被替换为 "-"，随后移除开头或结尾的 "-"。
// 因此，文件名中包含空格或全角标点的文章在旧站上使用了不同的 URL。
const JEKYLL_PRETTY_DISALLOWED = /[^\p{M}\p{L}\p{Nd}._~!$&'()+,;=@]+/gu;

export function jekyllSlug(name: string): string {
	return name.replace(JEKYLL_PRETTY_DISALLOWED, "-").replace(/^-|-$/g, "");
}

// 文章重命名前，此 Astro 网站使用的 URL。
const renamedPosts: Record<string, string> = {
	"2018/04/12/快速搭建私有网盘！Caddy+AriaNG+Aria2配置HTTPS离线下载网盘 ":
		"2018/04/12/快速搭建私有网盘！Caddy+AriaNG+Aria2配置HTTPS离线下载网盘",
	"2019/05/22/一个移动端模态框滚动穿透的解决方案 ":
		"2019/05/22/一个移动端模态框滚动穿透的解决方案",
};

/**
 * 生成所有与文章当前 URL 不同的旧文章 URL 重定向，供 Astro 的 `redirects` 选项使用。
 * 文章 id 是 postsDir 下去掉扩展名后的路径，与 src/content.config.ts 中的配置一致。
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
