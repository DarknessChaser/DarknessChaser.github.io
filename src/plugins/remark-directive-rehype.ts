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
			// 指令节点不属于 mdast 的节点联合类型。
			const node: Node = visited;
			if (!isDirective(node)) return;

			node.data ??= {};
			node.attributes = node.attributes || {};
			const firstChild = node.children[0] as
				| (Node & { data?: { directiveLabel?: boolean } })
				| undefined;
			if (firstChild?.data?.directiveLabel) {
				// 添加标记，表示该节点带有指令标签
				node.attributes["has-directive-label"] = true;
			}
			const hast = h(node.name, node.attributes);

			node.data.hName = hast.tagName;
			node.data.hProperties = hast.properties;
		});
	};
}
