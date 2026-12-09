// 자금장부 웹판: 설치형 앱(PWA)용. 아무것도 저장(캐시)하지 않고 늘 인터넷에서 최신판을 받는다.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
