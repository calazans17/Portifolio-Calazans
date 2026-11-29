const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const host = '127.0.0.1';
const port = Number(process.env.PORT || 4173);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.ttf': 'font/ttf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
};

http.createServer((request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }

  const file = path.resolve(__dirname, pathname === '/' ? 'index.html' : '.' + pathname);
  const relative = path.relative(__dirname, file);
  const type = types[path.extname(file)];
  if (relative.startsWith('..') || path.isAbsolute(relative) || !type
      || relative.split(path.sep).some(segment => segment.startsWith('.'))) {
    response.writeHead(404).end();
    return;
  }

  fs.readFile(file, (error, content) => {
    if (error) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' });
    response.end(content);
  });
}).listen(port, host, () => console.log('Local: http://localhost:' + port));