/* Local preview server for developers; no third-party dependencies.
   This is not a production server. Only binds to the local computer. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const port=Number(process.env.PORT)||8080;
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.mp4':'video/mp4','.webm':'video/webm','.vtt':'text/vtt; charset=utf-8','.txt':'text/plain; charset=utf-8','.xml':'application/xml'};
http.createServer((req,res)=>{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
  let pathname;
  try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400);res.end();return;}
  let target=path.resolve(root,'.'+pathname);
  if(target!==root&&!target.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
  if(/^\/(?:source|docs)(?:\/|$)/.test(pathname)){res.writeHead(403);res.end();return;}
  try{
    if(fs.statSync(target).isDirectory()){
      if(!pathname.endsWith('/')){res.writeHead(301,{Location:pathname+'/'});res.end();return;}
      target=path.join(target,'index.html');
    }
    const stat=fs.statSync(target);
    if(!stat.isFile())throw Error('not file');
    const contentType=types[path.extname(target)]||'application/octet-stream';
    // Range requests support seeking in video.
    if(req.headers.range&&contentType.startsWith('video/')){
      const m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range);
      if(m){const start=Number(m[1]),end=Math.min(m[2]?Number(m[2]):stat.size-1,stat.size-1);
        if(start>end||start>=stat.size){res.writeHead(416,{'Content-Range':'bytes */'+stat.size});res.end();return;}
        res.writeHead(206,{'Content-Type':contentType,'Content-Range':`bytes ${start}-${end}/${stat.size}`,'Accept-Ranges':'bytes','Content-Length':end-start+1});
        if(req.method==='HEAD')res.end();else fs.createReadStream(target,{start,end}).pipe(res);return;
      }
    }
    res.writeHead(200,{'Content-Type':contentType,'Content-Length':stat.size,'X-Content-Type-Options':'nosniff',...(contentType.startsWith('video/')?{'Accept-Ranges':'bytes'}:{})});
    if(req.method==='HEAD')res.end();else fs.createReadStream(target).pipe(res);
  }catch{
    const jp=pathname.startsWith('/ja/');
    const fallback=fs.readFileSync(path.join(root,jp?'ja/404.html':'404.html'),'utf8').replace('<head>','<head><base href="'+(jp?'/ja/':'/')+'">');
    res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(req.method==='HEAD'?'':fallback);
  }
}).listen(port,'127.0.0.1',()=>console.log('RxLogix V16 preview: http://127.0.0.1:'+port+'/'));
