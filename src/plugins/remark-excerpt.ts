import type { Root } from "mdast";
// biome-ignore lint/suspicious/noShadowRestrictedNames: <toString from mdast-util-to-string>
import { toString } from "mdast-util-to-string";

type AstroFile = { data: { astro: { frontmatter: Record<string, unknown> } } };

/* Use the post's first paragraph as the excerpt */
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
