// 更新するときは VERSION の数字を上げる
const VERSION='combobook-v1';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!=='combobook-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin===location.origin){
    e.respondWith(caches.open(VERSION).then(async c=>{
      const key=req.mode==='navigate'?'./index.html':req;
      const hit=await c.match(key,{ignoreSearch:true});
      if(hit)return hit;
      try{const res=await fetch(req);if(res.ok)c.put(req,res.clone());return res}catch(err){return hit||Response.error()}
    }));
    return;
  }
  if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.open('combobook-fonts').then(async c=>{
      const hit=await c.match(req);
      const net=fetch(req).then(res=>{c.put(req,res.clone());return res}).catch(()=>hit);
      return hit||net;
    }));
  }
});
