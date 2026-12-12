/**
 * Minimal static preview for the exported site.
 * Usage: node scripts/serve.mjs [port]
 * Directory-style URLs are served from <dir>/index.html, matching Next's
 * trailingSlash export and Cloudflare's asset handling.
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = new URL("../out/", import.meta.url).pathname;
const port = Number(process.argv[2] || process.env.PORT || 4173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};

async function resolve(pathname) {
  const clean = normalize(decodeURIComponent(pathname)).replace(/^(\.\.[/\\])+/, "");
  const candidates = [join(root, clean)];
  if (pathname.endsWith("/")) candidates.push(join(root, clean, "index.html"));
  else candidates.push(join(root, `${clean}.html`), join(root, clean, "index.html"));
  for (const candidate of candidates) {
    try {
      const info = await stat(candidate);
      if (info.isFile()) return candidate;
    } catch {
      /* try the next candidate */
    }
  }
  return null;
}

createServer(async (request, response) => {
  const url = new URL(request.url || "/", `http://localhost:${port}`);
  const file = await resolve(url.pathname);
  if (!file) {
    const fallback = join(root, "404.html");
    try {
      const body = await readFile(fallback);
      response.writeHead(404, { "content-type": types[".html"] });
      response.end(body);
    } catch {
      response.writeHead(404).end("Not found");
    }
    return;
  }
  const body = await readFile(file);
  response.writeHead(200, {
    "content-type": types[extname(file)] || "application/octet-stream",
  });
  response.end(body);
}).listen(port, () => {
  console.log(`AIPayCalc preview: http://127.0.0.1:${port}`);
});
