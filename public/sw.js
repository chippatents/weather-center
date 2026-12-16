/* Personal Weather Intelligence Center service worker: shows alerts as Windows / Android system notifications when the app is hosted (https). */
const SHELL='pwic-shell-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(SHELL).then(c=>c.addAll(['./','manifest.webmanifest','icons/weather-center-192.png','icons/weather-center-512.png'])).catch(()=>{}))});
/* Network first for the app page itself (always the newest version); cached copy only if offline. Weather data is never cached here, so nothing stale is shown as live. */
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith((r.mode==='navigate'?fetch(r.url,{cache:'no-cache',credentials:'same-origin'}):fetch(r)).then(res=>{if(res.ok&&r.mode==='navigate'){const c=res.clone();caches.open(SHELL).then(x=>x.put('./',c))}return res}).catch(()=>caches.match(r.mode==='navigate'?'./':r)));
});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SHELL).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('notificationclick',e=>{
  e.notification.close();const go=(e.notification.data&&e.notification.data.go)||'';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    for(const c of cs){c.postMessage({type:'pwic-go',go});return c.focus()}
    return self.clients.openWindow('./'+(go?'#'+go:''));
  }));
});
