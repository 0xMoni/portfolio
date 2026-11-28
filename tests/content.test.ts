/**
 * Guards the rules the portfolio content has to follow. Run with `npm test`
 * (Node's built-in runner with native TypeScript stripping; no extra deps).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { projects } from "../src/content/projects.ts";
import { achievements, archive, contributions, education, profile, skills } from "../src/content/profile.ts";

const root = join(import.meta.dirname, "..");
const publicFile = (p: string) => join(root, "public", p);

test("flagship projects are the five, in the agreed order", () => {
  assert.deepEqual(projects.map((p) => p.slug), ["unitrack", "quarry", "retryright", "debug-squad", "goirl"]);
});

test("slugs are unique and URL-safe", () => {
  const slugs = projects.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const s of slugs) assert.match(s, /^[a-z0-9-]+$/);
});

test("every metric states the conditions it was measured under", () => {
  for (const p of projects) {
    assert.ok(p.metrics.length > 0, `${p.slug} has no metrics`);
    for (const m of p.metrics) assert.ok(m.context.trim().length >= 20, `${p.slug} → "${m.value}" lacks context`);
  }
});

test("every case study has sections with unique ids and at least one source", () => {
  for (const p of projects) {
    const ids = p.sections.map((s) => s.id);
    assert.equal(new Set(ids).size, ids.length, `${p.slug} has duplicate section ids`);
    assert.ok(p.sections.length >= 4, `${p.slug} case study is too thin`);
    assert.ok(p.sources.length >= 1, `${p.slug} has no sources`);
  }
});

test("all external links use https", () => {
  const urls = [
    ...projects.flatMap((p) => [p.repo, p.live, ...p.sources.map((s) => s.href)]),
    ...archive.flatMap((a) => [a.repo, a.live]),
    ...contributions.flatMap((c) => [c.url, c.repoUrl]),
    ...Object.values(profile.links),
  ].filter((u): u is string => Boolean(u));
  for (const u of urls) assert.match(u, /^https:\/\//, u);
});

test("every referenced local asset exists", () => {
  const assets = [profile.photo, profile.resume];
  for (const p of projects) {
    if (p.preview.kind === "image") assets.push(p.preview.src);
    for (const s of p.sections) for (const b of s.blocks) if (b.kind === "image") assets.push(b.src);
  }
  for (const a of assets) assert.ok(existsSync(publicFile(a)), `missing asset: public${a}`);
});

test("the résumé is a real PDF", () => {
  const head = readFileSync(publicFile(profile.resume)).subarray(0, 5).toString();
  assert.equal(head, "%PDF-");
});

test("skills link only to projects that exist", () => {
  const slugs = new Set(projects.map((p) => p.slug));
  for (const g of skills) for (const s of g.items) for (const u of s.usedIn ?? []) assert.ok(slugs.has(u), `${s.name} → unknown project ${u}`);
});

test("excluded skills never appear", () => {
  const names = skills.flatMap((g) => g.items.map((s) => s.name.toLowerCase()));
  for (const banned of ["java", "c++", "kubernetes", "kafka", "aws", "azure", "spark", "airflow", "graphrag"]) {
    assert.ok(!names.some((n) => n.split(/[\s/·,&()]+/).includes(banned)), `banned skill present: ${banned}`);
  }
});

test("achievements never claim a win", () => {
  for (const a of achievements) assert.doesNotMatch(`${a.title} ${a.detail}`, /\b(won|winner|1st|first place|champion)\b/i, a.title);
});

test("internal achievement links point at real case studies", () => {
  const slugs = new Set(projects.map((p) => `/work/${p.slug}`));
  for (const a of achievements) if (a.link?.startsWith("/")) assert.ok(slugs.has(a.link), a.link);
});

test("contributions are marked merged and link to a pull request", () => {
  for (const c of contributions) {
    assert.equal(c.status, "Merged");
    assert.match(c.url, /\/pull\/\d+$/);
    assert.ok(c.url.endsWith(`/${c.pr}`));
  }
});

test("education is present", () => {
  assert.ok(education.school && education.degree && education.years);
});
