import { h } from "hastscript";
import type { Node, Parent, Root } from "mdast";
import { visit } from "unist-util-visit";

type DirectiveNode = Parent & {
	type: "containerDirective" | "leafDirective" | "textDirective";
	name: string;
	attributes?: Record<string, string | boolean | null | undefined> | null;
	data?: {
		hName?: string;
		hProperties?: Record<string, unknown>;
	};
};

function isDirective(node: Node): node is DirectiveNode {
	return (
		node.type === "containerDirective" ||
		node.type === "leafDirective" ||
		node.type === "textDirective"
	);
}

export function parseDirectiveNode() {
	return (tree: Root) => {
		visit(tree, (visited) => {
			// Directive nodes are not part of mdast's node union.
			const node: Node = visited;
			if (!isDirective(node)) return;

			node.data ??= {};
			node.attributes = node.attributes || {};
			const firstChild = node.children[0] as
				| (Node & { data?: { directiveLabel?: boolean } })
				| undefined;
			if (firstChild?.data?.directiveLabel) {
				// Add a flag to the node to indicate that it has a directive label
				node.attributes["has-directive-label"] = true;
			}
			const hast = h(node.name, node.attributes);

			node.data.hName = hast.tagName;
			node.data.hProperties = hast.properties;
		});
	};
}
