import { build } from "esbuild";
import { createServer } from "node:http";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const output = path.join(os.tmpdir(), "lingo-live-preview");
await mkdir(output, { recursive: true });
await build({
  absWorkingDir: root,
  entryPoints: ["src/app/english/preview-entry.tsx"],
  bundle: true,
  minify: true,
  sourcemap: false,
  platform: "browser",
  format: "iife",
  target: ["es2020"],
  outfile: path.join(output, "app.js"),
  loader: { ".css": "css" },
  define: {
    "process.env.NEXT_PUBLIC_SUPABASE_URL": JSON.stringify(process.env.NEXT_PUBLIC_SUPABASE_URL || ""),
    "process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY": JSON.stringify(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""),
  },
});
const types = { "/app.js": ["app.js", "text/javascript; charset=utf-8"], "/app.css": ["app.css", "text/css; charset=utf-8"] };
const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#fafbf8"><title>Lingo — İngilizce öğren</title><link rel="stylesheet" href="/app.css"></head><body style="margin:0"><div id="root"></div><script src="/app.js" defer></script></body></html>`;
const server = createServer(async (request, response) => {
  const pathname = new URL(request.url || "/", "http://preview").pathname;
  if (pathname === "/" || pathname === "/english") {
    response.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
    response.end(html);
    return;
  }
  const asset = types[pathname];
  if (asset) {
    try {
      response.writeHead(200, { "content-type": asset[1], "cache-control": "no-store" });
      response.end(await readFile(path.join(output, asset[0])));
    } catch {
      response.writeHead(404);
      response.end("Not found");
    }
    return;
  }
  response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
  response.end("Not found");
});
const port = Number(process.env.PORT || 4173);
server.listen(port, "0.0.0.0", () => console.log(`Lingo preview ready on http://0.0.0.0:${port}`));
