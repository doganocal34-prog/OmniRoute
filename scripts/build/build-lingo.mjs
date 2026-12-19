import { build } from "esbuild";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const outdir = path.resolve("dist/lingo");
await mkdir(outdir, { recursive: true });
await build({
  absWorkingDir: process.cwd(),
  entryPoints: ["src/app/english/preview-entry.tsx"],
  bundle: true,
  minify: true,
  sourcemap: false,
  platform: "browser",
  format: "iife",
  target: ["es2020"],
  outfile: path.join(outdir, "app.js"),
  loader: { ".css": "css" },
  define: {
    "process.env.NEXT_PUBLIC_SUPABASE_URL": JSON.stringify(process.env.NEXT_PUBLIC_SUPABASE_URL || ""),
    "process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY": JSON.stringify(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""),
  },
});
const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#fafbf8"><meta name="description" content="Kişiye özel İngilizce öğrenme yolu, CEFR seviye testi ve akıllı tekrar."><title>Lingo — İngilizce öğren</title><link rel="stylesheet" href="/app.css"></head><body style="margin:0"><div id="root"></div><script src="/app.js" defer></script></body></html>`;
await writeFile(path.join(outdir, "index.html"), html);
await mkdir(path.join(outdir, "english"), { recursive: true });
await writeFile(path.join(outdir, "english", "index.html"), html);
console.log(`Lingo static site built to ${outdir}`);
