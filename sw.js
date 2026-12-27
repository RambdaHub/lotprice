// LotPrice 오프라인 실행용. 온라인이면 항상 최신 파일을 받고, 연결이 안 될 때만 저장본을 쓴다.
// 같은 도메인의 다른 앱 캐시는 건드리지 않도록 이름에 접두사를 붙인다.
const CACHE = 'lotprice-app-v1';
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.add(new Request('./', { cache: 'reload' }))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('lotprice-app-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  // 화면 열기만 처리. Supabase 요청은 그대로 통과
  if (e.request.mode !== 'navigate') return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), stop = new AbortController(), t = setTimeout(() => stop.abort(), 5000);
    try {
      const res = await fetch(self.registration.scope, { cache: 'no-cache', signal: stop.signal });
      if (!res.ok) throw 0;
      await cache.put('./', res.clone());
      return res;
    } catch (err) { return (await cache.match('./')) || fetch(e.request); }
    finally { clearTimeout(t); }
  })());
});
