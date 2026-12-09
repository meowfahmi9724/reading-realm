self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('push',e=>e.waitUntil((async()=>{let n=[];try{const r=await(await caches.open('rr-timers')).match('/rr-timers');const now=Date.now();n=(await r.json()).filter(x=>x.end<=now+60000&&x.end>now-600000).map(x=>x.name)}catch(err){}
await self.registration.showNotification('⏰ কাজের সময় শেষ',{body:n.join(', ')||'আপনার একটি কাজের সময় হয়ে গেছে',icon:'icon-192.png',vibrate:[400,150,400,150,600],tag:'rr-timer',renotify:true,requireInteraction:true})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))});
