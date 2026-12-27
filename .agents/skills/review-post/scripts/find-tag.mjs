// Print `true` if any post's frontmatter `tags` contains the given tag, else `false`.
//
// Usage:
//   node .workbuddy/skills/review-post/scripts/find-tag.mjs 习作

import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { parse } from "yaml";

const tag = process.argv[2];

if (!tag) {
  console.error("usage: node find-tag.mjs <tag>");
  process.exit(2);
}

const contentDir = join(resolve(import.meta.dirname, "../../../.."), "content");

const found = readdirSync(contentDir)
  .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"))
  .some((file) => {
    const match = readFileSync(join(contentDir, file), "utf8").match(
      /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/,
    );
    if (!match) return false;

    let data;
    try {
      data = parse(match[1]);
    } catch {
      return false;
    }

    const rawTags = data?.tags;
    const tags = Array.isArray(rawTags) ? rawTags : rawTags == null ? [] : [rawTags];
    return tags.some((t) => typeof t === "string" && t.trim() === tag.trim());
  });

console.log(found);
