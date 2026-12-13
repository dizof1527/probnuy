/* Offline support for GitHub Pages, including repositories in a subdirectory. */
const ROOT=new URL('./',self.location.href);
const PREFIX='bashgau:'+ROOT.pathname+':';
const RELEASE='2026-12-13.5';
const CACHE=PREFIX+RELEASE;
const APP=new URL('index.html',ROOT).href;
const ASSETS=['manifest.webmanifest','icon.png','icon-192.png','account.html','account-cover.jpg','teacher.html','personal.html',
 'schedule-palette.js','schedule-palette.js?v='+RELEASE,'account-theme.js','schedule-cloud.js','vendor/supabase-2.119.2.js',
 ...['supabase-client.js','timetable-gate.js','timetable.js','account.js','account-fx.js','account-language.js','account.css','teacher.js','personal.js'].map(path=>path+'?v='+RELEASE)].map(path=>new URL(path,ROOT).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 const files=[APP,...ASSETS];
 // Commit only a complete release. A failed install leaves the active worker intact.
 await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})));
 for(const url of files.filter(url=>url.endsWith('.html'))){
  const html=await (await cache.match(url)).text();
  if(!html.includes('?v='+RELEASE))throw new Error('Mixed release: '+url);
 }
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==ROOT.origin||request.cache==='no-store')return;
 const page=request.mode==='navigate';
 const key=page?(url.pathname===ROOT.pathname?APP:url.origin+url.pathname):url.href;
 if(key!==APP&&!ASSETS.includes(key))return;
 event.respondWith((async()=>{
  const saved=await caches.match(key,{cacheName:CACHE}).catch(()=>null);
  if(!saved)return fetch(request);
  if(!page&&url.searchParams.get('v')===RELEASE)return saved;
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4500);
  try{
   const response=await fetch(request,{cache:'no-cache',signal:controller.signal});
   if(!response.ok||response.redirected)return saved;
   if(page&&!(await response.clone().text()).includes('?v='+RELEASE)){
    self.registration.update().catch(()=>{});
    return saved;
   }
   return response;
  }catch{return saved}
  finally{clearTimeout(timer)}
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
