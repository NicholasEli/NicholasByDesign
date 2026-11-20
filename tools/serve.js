/**
 * Preview only public site files with Node's built-in HTTP server.
 */
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const project_root = fileURLToPath(new URL('../', import.meta.url));
const port = Number(process.env.PORT || 3000);
const content_types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

/**
 * Serve static site files without exposing development files or environment settings.
 * @param request - The incoming HTTP request.
 * @param response - The outgoing HTTP response.
 * @returns A completed response.
 */
async function handle_request(request, response) {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    return response.end();
  }

  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (pathname === '/home-page' || pathname === '/home-page/') {
      response.writeHead(301, { Location: '/' });
      return response.end();
    }

    let relative_path = pathname.slice(1) || 'index.html';
    const first_segment = relative_path.split('/')[0];
    const public_directories = ['styles', 'scripts', 'components', 'public'];
    if (relative_path !== 'index.html' && !public_directories.includes(first_segment)) {
      relative_path = `public/${relative_path}`;
    }

    const file_path = resolve(project_root, relative_path);
    const allowed_roots = public_directories.map(
      (directory) => resolve(project_root, directory) + sep
    );
    const allowed_path =
      file_path === resolve(project_root, 'index.html') ||
      allowed_roots.some((directory) => file_path.startsWith(directory));
    if (!allowed_path || relative_path.split('/').some((segment) => segment.startsWith('.'))) {
      response.writeHead(404);
      return response.end('Not found');
    }

    const content = await readFile(file_path);
    response.writeHead(200, {
      'Content-Type': content_types[extname(file_path)] || 'application/octet-stream'
    });
    return response.end(request.method === 'HEAD' ? null : content);
  } catch {
    response.writeHead(404);
    return response.end('Not found');
  }
}

/**
 * Report the URL once the local preview server is listening.
 * @returns No value, following the server callback contract.
 */
function report_ready() {
  console.log(`Static site available at http://localhost:${port}/`);
  return;
}

createServer(handle_request).listen(port, '127.0.0.1', report_ready);
