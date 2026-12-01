#!/usr/bin/env node
// Checks the AGENTS.md design rules that a script can check exactly:
// 1. `src.*` colours mark where an ingredient came from, and nothing else.
// 2. Every recipe in the designs is one a real test extracted.
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.argv[2] ?? new URL("..", import.meta.url).pathname;
const designs = join(root, ".context/designs/mobile");
const groundTruth = join(root, ".context/raw/2026-11-30-video-recipe-market/accuracy/ground-truth.md");

// Files that draw a source tag or a seen-only ingredient, and the src colours each may use.
const srcAllowed = {
	"components/source-tag.html": /./, // the tags themselves
	"components/ingredient-row.html": /^src-guessed/, // the seen-only row
	"styles.css": /^src-guessed/, // .ing-row--check
	"styles/colors.html": /./, // the palette page
	"review/review.html": /^src-guessed/, // the count of seen-only ingredients
};

const files = (dir) =>
	readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
		e.isDirectory() ? files(join(dir, e.name)) : /\.(html|css)$/.test(e.name) ? [join(dir, e.name)] : [],
	);

const recipes = new Set(
	[...readFileSync(groundTruth, "utf8").matchAll(/^## \d+\. (.+?) — /gm)].map((m) => m[1].toLowerCase()),
);

const problems = [];
for (const file of files(designs)) {
	const rel = relative(designs, file);
	readFileSync(file, "utf8")
		.split("\n")
		.forEach((line, i) => {
			const at = `${rel}:${i + 1}`;
			for (const [, token] of line.matchAll(/(?:--|[\w-]*?-)(src-[a-z]+(?:-[a-z]+)?)\b/g)) {
				const allowed = srcAllowed[rel];
				if (!allowed || !allowed.test(token)) problems.push(`${at}: ${token} used outside a source tag`);
			}
			const names = /^(components|styles)\//.test(rel) ? [] : [
				...line.matchAll(/<c-(?:recipe-tile|recipe-row|history-row)\b[^>]*\bheading="([^"]+)"/g),
				...line.matchAll(/<p class="text-2xl font-extrabold[^"]*">([^<]+)<\/p>/g),
			];
			for (const [, name] of names) {
				if (!recipes.has(name.toLowerCase())) problems.push(`${at}: recipe "${name}" is not in the accuracy test`);
			}
		});
}

if (problems.length) {
	console.error(problems.join("\n"));
	process.exit(1);
}
console.log(`designs ok: src colours and ${recipes.size} tested recipes`);
