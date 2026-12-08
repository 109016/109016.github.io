/* 智能AI助手 离线缓存：页面网络优先（保证更新及时），离线时用缓存兜底；同源静态资源缓存优先 */
var CACHE='aihub-shell-v1';
self.addEventListener('install',function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(c){return c.addAll(['/','/index.html'])}).then(function(){return self.skipWaiting()})
  );
});
self.addEventListener('activate',function(e){
  e.waitUntil(
    caches.keys().then(function(ks){
      return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}));
    }).then(function(){return self.clients.claim()})
  );
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  var url=e.request.url;
  /* 只处理同源请求，模型接口等第三方请求不拦截 */
  if(url.indexOf(self.location.origin)!==0)return;
  if(e.request.mode==='navigate'||url===self.location.origin+'/'||url===self.location.origin+'/index.html'){
    e.respondWith(
      fetch(e.request).then(function(r){
        var cp=r.clone();
        caches.open(CACHE).then(function(c){c.put('/index.html',cp)});
        return r;
      }).catch(function(){
        return caches.match('/index.html').then(function(r){return r||caches.match('/')});
      })
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(function(r){
      if(r)return r;
      return fetch(e.request).then(function(r2){
        if(r2&&r2.status===200){
          var cp=r2.clone();
          caches.open(CACHE).then(function(c){c.put(e.request,cp)});
        }
        return r2;
      });
    })
  );
});
