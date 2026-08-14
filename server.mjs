import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';

const root = resolve(process.argv[2] || '.');
const port = Number(process.argv[3] || 5173);
const types = { '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp' };
const server = http.createServer(async (req,res)=>{
  try {
    const raw = decodeURIComponent((req.url || '/').split('?')[0]);
    const safe = normalize(raw).replace(/^([.][.][/\\])+/, '');
    let file = join(root, safe === '/' ? 'index.html' : safe);
    const info = await stat(file).catch(()=>null);
    if (info?.isDirectory()) file = join(file,'index.html');
    const body = await readFile(file);
    res.writeHead(200,{ 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Cache-Control':'no-store' });
    res.end(body);
  } catch {
    res.writeHead(404,{ 'Content-Type':'text/plain; charset=utf-8' });
    res.end('Not Found');
  }
});
server.listen(port,()=>console.log(`NOCTURNE HOUSE preview: http://localhost:${port}`));
