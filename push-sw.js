self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>e.waitUntil((async()=>{
let n=[];
try{const r=await(await caches.open('rr-timers')).match('/rr-timers');const now=Date.now();n=(await r.json()).filter(x=>x.end<=now+60000&&x.end>now-600000).map(x=>x.name)}catch(err){}
await self.registration.showNotification('⏰ কাজের সময় শেষ',{
body:n.join(', ')||'আপনার একটি কাজের সময় হয়ে গেছে',
icon:'icon-192.png',badge:'icon-192.png',
vibrate:[500,200,500,200,800],
silent:false,
tag:'rr-timer-'+Date.now(),
renotify:true,
requireInteraction:true,
timestamp:Date.now()
})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL('./',self.location).href;e.waitUntil((async()=>{const l=await clients.matchAll({type:'window',includeUncontrolled:true});for(const c of l)if(c.url.startsWith(u)&&'focus'in c)return c.focus();return clients.openWindow(u)})())});
