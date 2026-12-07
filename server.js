// Minimal static file server for Railway (no dependencies).
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, "public");

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
};

function send(res, status, body, headers) {
  res.writeHead(status, Object.assign({}, SECURITY_HEADERS, headers));
  res.end(body);
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return send(res, 405, "Method Not Allowed", { Allow: "GET, HEAD" });
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    return send(res, 400, "Bad Request");
  }

  if (pathname === "/health") return send(res, 200, "ok", { "Content-Type": "text/plain" });

  let filePath = path.normalize(path.join(ROOT, pathname));
  if (filePath !== ROOT && !filePath.startsWith(ROOT + path.sep)) return send(res, 403, "Forbidden");

  fs.stat(filePath, (err, stat) => {
    if (!err && stat.isDirectory()) {
      filePath = path.join(filePath, "index.html");
    } else if (err) {
      // Unknown paths without an extension fall back to the home page.
      if (!path.extname(pathname)) filePath = path.join(ROOT, "index.html");
      else return send(res, 404, "Not Found", { "Content-Type": "text/plain" });
    }

    fs.readFile(filePath, (readErr, data) => {
      if (readErr) return send(res, 404, "Not Found", { "Content-Type": "text/plain" });
      const ext = path.extname(filePath).toLowerCase();
      // HTML, CSS, JS revalidate on each visit so content edits show up immediately.
      const cache = /\.(png|jpe?g|webp|gif|svg|ico|woff2|pdf)$/.test(ext) ? "public, max-age=86400" : "no-cache";
      send(res, 200, req.method === "HEAD" ? undefined : data, {
        "Content-Type": TYPES[ext] || "application/octet-stream",
        "Cache-Control": cache,
      });
    });
  });
});

server.listen(PORT, () => console.log(`EuPC conference site running on port ${PORT}`));
