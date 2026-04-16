const http = require('http');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.resolve(__dirname, 'public');

// const MIME_TYPES = {
//   '.html': 'text/html',
//   '.css':  'text/css',
//   '.js':   'application/javascript',
//   '.png':  'image/png',
//   '.jpg':  'image/jpeg',
//   '.ico':  'image/x-icon'
// };

const server = http.createServer((req, res) => {
  const requestedPath = req.url === '/' ? '/index.html' : req.url;
  const filePath = path.normalize(path.join(PUBLIC_DIR, requestedPath));

//   if (!filePath.startsWith(PUBLIC_DIR)) {
//     res.writeHead(403);
//     return res.end('403 Forbidden: Path traversal blocked.');
//   }

//   const ext = path.extname(filePath);
//   const contentType = MIME_TYPES[ext] || 'application/octet-stream';

//   fs.readFile(filePath, (err, content) => {
//     if (err) {
//       res.writeHead(err.code === 'ENOENT' ? 404 : 500);
//       return res.end(err.code === 'ENOENT' ? '404 Not Found' : '500 Internal Server Error');
//     }
//     res.writeHead(200, { 'Content-Type': contentType });
//     res.end(content);
//   });
});

server.listen(PORT, () => {
  console.log(`Static site listening on http://0.0.0.0:${PORT}`);
});