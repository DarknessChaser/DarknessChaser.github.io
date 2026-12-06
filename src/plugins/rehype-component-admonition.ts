import type { Element, ElementContent, Properties } from "hast";
import { h } from "hastscript";

export type AdmonitionType =
	| "tip"
	| "note"
	| "important"
	| "caution"
	| "warning";

/**
 * Creates an admonition component.
 *
 * @param properties - The directive's attributes.
 * @param children - The children elements of the component.
 * @param type - The admonition type.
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
		label = children[0] as Element; // The first child is the label
		body = children.slice(1);
		label.tagName = "div"; // Change the tag <p> to <div>
	}

	return h("blockquote", { class: `admonition bdm-${type}` }, [
		h("span", { class: "bdm-title" }, label ? label : type.toUpperCase()),
		...body,
	]);
}
