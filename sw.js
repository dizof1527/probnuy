/* Offline support for GitHub Pages, including repositories in a subdirectory. */
const ROOT=new URL('./',self.location.href);
const PREFIX='bashgau:'+ROOT.pathname+':';
const RELEASE='2026-12-06.12';
const CACHE=PREFIX+RELEASE;
const APP=new URL('index.html',ROOT).href;
const ASSETS=['manifest.webmanifest','icon.png','icon-192.png','account.html','account-cover.jpg','teacher.html','personal.html',
 'schedule-palette.js','account-theme.js','schedule-cloud.js','vendor/supabase-2.119.2.js',
 ...['supabase-client.js','timetable-gate.js','timetable.js','account.js','account-language.js','account.css','teacher.js','personal.js'].map(path=>path+'?v='+RELEASE)].map(path=>new URL(path,ROOT).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 const response=await fetch(new Request(APP,{cache:'reload'}));
 if(!response.ok)throw new Error('The timetable could not be saved');
 await cache.put(APP,response);
 await Promise.allSettled(ASSETS.map(async url=>{const res=await fetch(new Request(url,{cache:'reload'}));if(res.ok)await cache.put(url,res)}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==ROOT.origin)return;
 const isApp=request.mode==='navigate'&&(url.pathname===ROOT.pathname||url.pathname===new URL(APP).pathname);
 if(isApp){event.respondWith((async()=>{
  const cache=await caches.open(CACHE),controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),4500);
  try{const response=await fetch(request,{cache:'no-cache',signal:controller.signal});if(!response.ok)throw new Error('Timetable unavailable');await cache.put(APP,response.clone());return response}
  catch{const saved=await cache.match(APP);return saved||new Response('Open the timetable once while online to save it for offline use.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})}
  finally{clearTimeout(timeout)}
 })());return}
 if(ASSETS.includes(url.href))event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{const response=await fetch(request);if(!response.ok)throw new Error('Asset unavailable');await cache.put(request,response.clone());return response}
  catch{return await cache.match(request)||Response.error()}
 })());
});

// Open the timetable when a change notification is tapped.
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{
  const tomorrow=event.notification.data?.tomorrow;
 const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const existing=windows.find(client=>new URL(client.url).origin===ROOT.origin&&new URL(client.url).pathname.startsWith(ROOT.pathname));
  if(existing&&(!tomorrow||['','index.html'].some(path=>new URL(existing.url).pathname===new URL(path,ROOT).pathname))){await existing.focus();existing.postMessage({type:tomorrow?'OPEN_TOMORROW':'OPEN_SCHEDULE_CHANGES'});return}
  await self.clients.openWindow(new URL(tomorrow?'./?tomorrow=1':'./?changes=1',ROOT).href);
 })());
});
