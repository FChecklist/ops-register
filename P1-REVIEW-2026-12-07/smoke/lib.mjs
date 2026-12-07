// Tiny assertion recorder. Every check belongs to a COMBINATION CLASS (a row of 02-PERMUTATIONS.csv) and a RULE id.
import { pathToFileURL } from "node:url";
export const classes = new Map(); // id -> {id, product, title, dims, rules:Set, combos, pass, fail, fails:[]}
export const prunes = [];
export function cls(id, product, title, dims) {
  if (!classes.has(id)) classes.set(id, { id, product, title, dims, rules: new Set(), combos: 0, checks: 0, pass: 0, fail: 0, fails: [] });
  return classes.get(id);
}
/** One combination = one input tuple; inside it, every rule is one check. */
export function combo(c) { c.combos++; }
export function check(c, rule, ok, input, where, detail = "") {
  c.rules.add(rule); c.checks++;
  if (ok) c.pass++;
  else { c.fail++; if (c.fails.length < 200) c.fails.push({ rule, input: typeof input === "string" ? input : JSON.stringify(input), where, detail: String(detail).slice(0, 300) }); }
}
export function prune(classId, what, why) { prunes.push({ classId, what, why }); }
export const imp = (p) => import(pathToFileURL(p).href);
export function* product(...lists) {
  const rec = function* (i, acc) { if (i === lists.length) { yield acc; return; } for (const v of lists[i]) yield* rec(i + 1, [...acc, v]); };
  yield* rec(0, []);
}
