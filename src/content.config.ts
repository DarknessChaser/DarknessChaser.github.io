import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// 重要：generateId 会原样保留文件路径（大小写、中文字符和标点），
// 因此文章 URL 会直接对应目录结构：
// /YYYY/MM/DD/<filename-slug>/
const postsCollection = defineCollection({
	loader: glob({
		pattern: "**/*.md",
		base: "./src/content/posts",
		generateId: ({ entry }) => entry.replace(/\.md$/, "").replace(/\\/g, "/"),
	}),
	schema: z.object({
		title: z.string(),
		published: z.date(),
		updated: z.date().optional(),
		draft: z.boolean().optional().default(false),
		description: z.string().optional().default(""),
		image: z.string().optional().default(""),
		tags: z.array(z.string()).optional().default([]),
		category: z.string().optional().nullable().default(""),
		lang: z.string().optional().default(""),
	}),
});
const specCollection = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/spec" }),
	schema: z.object({}),
});
export const collections = {
	posts: postsCollection,
	spec: specCollection,
};
