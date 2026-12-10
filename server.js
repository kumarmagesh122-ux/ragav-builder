const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT_DIR = __dirname;
const PORT = parseInt(process.env.PORT || '3000', 10);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

function safeResolvePath(reqUrl) {
  const cleanUrl = (reqUrl || '/').split('?')[0].split('#')[0];
  let rel = decodeURIComponent(cleanUrl);
  if (rel === '/' || rel === '') rel = '/index.html';
  const normalized = path.normalize(rel).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(ROOT_DIR, normalized);
  if (!fullPath.startsWith(ROOT_DIR)) return null;
  return fullPath;
}

const REDIRECT_MAP = {
  '/about-us': '/about',
  '/land-visit': '/services/land-visit-site-inspection',
  '/vastu-planning': '/services/vastu-architectural-design',
  '/3d-elevation-design': '/services/3d-elevation-visualization',
  '/house-construction': '/services/turnkey-house-construction',
  '/interior-design': '/services/interior-design',
  '/waterproofing-services': '/services/waterproofing-solutions',
  '/guides': '/blog'
};

const server = http.createServer((req, res) => {
  const rawPath = ((req.url || '/').split('?')[0].split('#')[0]).replace(/\/+$/, '') || '/';
  if (REDIRECT_MAP[rawPath]) {
    res.writeHead(308, { Location: REDIRECT_MAP[rawPath] });
    res.end();
    return;
  }
  const filePath = safeResolvePath(req.url);
  if (!filePath) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stat) => {
    const resolvedPath =
      !err && stat.isFile()
        ? filePath
        : fs.existsSync(filePath + '.html')
          ? filePath + '.html'
          : null;

    if (!resolvedPath) {
      const notFoundPage = path.join(ROOT_DIR, '404.html');
      if (fs.existsSync(notFoundPage)) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        fs.createReadStream(notFoundPage).pipe(res);
        return;
      }
      res.writeHead(404);
      res.end('Not found');
      return;
    }

    const activeStat = resolvedPath === filePath ? stat : fs.statSync(resolvedPath);
    const ext = path.extname(resolvedPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const range = req.headers.range;

    if (range) {
      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? Math.min(parseInt(parts[1], 10), activeStat.size - 1) : activeStat.size - 1;

      if (Number.isNaN(start) || start >= activeStat.size || end < start) {
        res.writeHead(416, { 'Content-Range': `bytes */${activeStat.size}` });
        res.end();
        return;
      }

      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${activeStat.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': end - start + 1,
        'Content-Type': contentType
      });
      fs.createReadStream(resolvedPath, { start, end }).pipe(res);
      return;
    }

    res.writeHead(200, {
      'Accept-Ranges': 'bytes',
      'Content-Length': activeStat.size,
      'Content-Type': contentType
    });
    fs.createReadStream(resolvedPath).pipe(res);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`RAGAV BUILDERS serving at http://127.0.0.1:${PORT}`);
});
