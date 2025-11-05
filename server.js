/**
 * Simple HTTP server for CellEvo
 * Serves the simulation locally for development
 */

import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { extname, join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const PORT = process.env.PORT || 3000;

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = createServer(async (req, res) => {
  console.log(`${req.method} ${req.url}`);

  try {
    // Default to index.html
    let filePath = req.url === '/' ? '/public/index.html' : req.url;

    // Security: prevent directory traversal
    if (filePath.includes('..')) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    // Resolve file path
    const fullPath = join(__dirname, filePath);

    // Read and serve file
    const data = await readFile(fullPath);
    const ext = extname(filePath);
    const mimeType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, { 'Content-Type': mimeType });
    res.end(data);

  } catch (error) {
    if (error.code === 'ENOENT') {
      res.writeHead(404);
      res.end('File not found');
    } else {
      res.writeHead(500);
      res.end('Internal server error');
      console.error(error);
    }
  }
});

server.listen(PORT, () => {
  console.log(`\n🧬 CellEvo Server Started!\n`);
  console.log(`   Local: http://localhost:${PORT}`);
  console.log(`\n   Press Ctrl+C to stop\n`);
});
