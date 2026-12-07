// ESM hooks so plain Node can import the products' real TypeScript, read-only (nothing is written to any repo):
//  1. resolve: extensionless relative imports -> .ts / index.ts
//  2. resolve: bare "@noble/*" -> a local node_modules that has it (tambola-live-check), because the Housie checkout has no @noble installed
//  3. load: .ts files are transpiled with the TypeScript compiler found in the Housie checkout (handles constructor parameter properties, which Node's strip-only mode refuses)
import { existsSync, statSync, readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
const req = createRequire("file:///C:/ct/bld-housie1179/package.json");
const ts = req("typescript");
const NOBLE = "C:/ct/tambola-live-check/node_modules/";
const nobleReq = createRequire(pathToFileURL(NOBLE + "x.js").href);
export async function resolve(spec, ctx, next) {
  if (spec.startsWith("@noble/")) { try { return next(pathToFileURL(nobleReq.resolve(spec)).href, ctx); } catch (e) { /* fall through */ } }
  if ((spec.startsWith("./") || spec.startsWith("../")) && ctx.parentURL?.startsWith("file:")) {
    const base = fileURLToPath(new URL(spec, ctx.parentURL));
    for (const c of [base, base + ".ts", base + "/index.ts", base + ".js", base + ".mjs"]) {
      if (existsSync(c) && statSync(c).isFile()) return next(pathToFileURL(c).href, ctx);
    }
  }
  return next(spec, ctx);
}
export async function load(url, ctx, next) {
  if (url.startsWith("file:") && url.endsWith(".ts")) {
    const src = readFileSync(fileURLToPath(url), "utf8");
    const out = ts.transpileModule(src, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, verbatimModuleSyntax: false, useDefineForClassFields: false }, fileName: fileURLToPath(url) });
    return { format: "module", source: out.outputText, shortCircuit: true };
  }
  if (url.startsWith("file:") && url.endsWith(".json")) return { format: "json", source: readFileSync(fileURLToPath(url), "utf8"), shortCircuit: true };
  return next(url, ctx);
}
