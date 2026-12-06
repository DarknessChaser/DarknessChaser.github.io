/* Create a new post at src/content/posts/YYYY/MM/DD/<slug>.md
 *
 * Usage: pnpm new-post <slug> [--date YYYY-MM-DD]
 *
 * The file path is the post's URL (/YYYY/MM/DD/<slug>/), so the slug is kept
 * exactly as typed, including case, CJK characters and punctuation.
 */

import fs from "node:fs";
import path from "node:path";

const POSTS_DIR = "./src/content/posts";

function usage(message) {
	console.error(`Error: ${message}
Usage: pnpm new-post <slug> [--date YYYY-MM-DD]`);
	process.exit(1);
}

function today() {
	const now = new Date();
	const year = now.getFullYear();
	const month = String(now.getMonth() + 1).padStart(2, "0");
	const day = String(now.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

const args = process.argv.slice(2);
let date = today();
const dateIndex = args.indexOf("--date");
if (dateIndex !== -1) {
	date = args[dateIndex + 1];
	args.splice(dateIndex, 2);
	if (!/^\d{4}-\d{2}-\d{2}$/.test(date ?? "")) {
		usage("--date must be in YYYY-MM-DD format");
	}
}

const slug = args[0]?.trim().replace(/\.md$/i, "");
if (!slug) usage("No slug provided");
if (/[\\/]/.test(slug)) usage("The slug must not contain path separators");

const fullPath = path.join(POSTS_DIR, ...date.split("-"), `${slug}.md`);
if (fs.existsSync(fullPath)) usage(`${fullPath} already exists`);

fs.mkdirSync(path.dirname(fullPath), { recursive: true });
fs.writeFileSync(
	fullPath,
	`---
title: "${slug.replace(/"/g, '\\"')}"
description: ""
published: ${date}
category: "技术文档"
tags: []
---
`,
);

console.log(`Post ${fullPath} created`);
