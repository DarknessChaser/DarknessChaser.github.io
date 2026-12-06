import type { Root } from "mdast";
// biome-ignore lint/suspicious/noShadowRestrictedNames: <名称来自 mdast-util-to-string 的 toString>
import { toString } from "mdast-util-to-string";

type AstroFile = { data: { astro: { frontmatter: Record<string, unknown> } } };

/* 使用文章的第一段作为摘要 */
export function remarkExcerpt() {
	return (tree: Root, { data }: AstroFile) => {
		let excerpt = "";
		for (const node of tree.children) {
			if (node.type !== "paragraph") {
				continue;
			}
			excerpt = toString(node);
			break;
		}
		data.astro.frontmatter.excerpt = excerpt;
	};
}
