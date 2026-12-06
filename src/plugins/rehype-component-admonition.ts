import type { Element, ElementContent, Properties } from "hast";
import { h } from "hastscript";

export type AdmonitionType =
	| "tip"
	| "note"
	| "important"
	| "caution"
	| "warning";

/**
 * 创建提示框组件。
 *
 * @param properties - 指令属性。
 * @param children - 组件的子元素。
 * @param type - 提示框类型。
 */
export function AdmonitionComponent(
	properties: Properties,
	children: ElementContent[],
	type: AdmonitionType,
): Element {
	if (!Array.isArray(children) || children.length === 0)
		return h(
			"div",
			{ class: "hidden" },
			'Invalid admonition directive. (Admonition directives must be of block type ":::note{name="name"} <content> :::")',
		);

	let label: Element | null = null;
	let body = children;
	if (properties?.["has-directive-label"]) {
		label = children[0] as Element; // 第一个子元素作为标签
		body = children.slice(1);
		label.tagName = "div"; // 将标签从 <p> 改为 <div>
	}

	return h("blockquote", { class: `admonition bdm-${type}` }, [
		h("span", { class: "bdm-title" }, label ? label : type.toUpperCase()),
		...body,
	]);
}
