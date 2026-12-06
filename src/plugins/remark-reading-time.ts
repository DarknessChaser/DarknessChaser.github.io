import type { Root } from "mdast";
// biome-ignore lint/suspicious/noShadowRestrictedNames: <名称来自 mdast-util-to-string 的 toString>
import { toString } from "mdast-util-to-string";
import getReadingTime from "reading-time";

type AstroFile = { data: { astro: { frontmatter: Record<string, unknown> } } };

export function remarkReadingTime() {
	return (tree: Root, { data }: AstroFile) => {
		const textOnPage = toString(tree);
		const readingTime = getReadingTime(textOnPage);
		data.astro.frontmatter.minutes = Math.max(
			1,
			Math.round(readingTime.minutes),
		);
		data.astro.frontmatter.words = readingTime.words;
	};
}
