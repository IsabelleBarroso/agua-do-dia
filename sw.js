/* Água do dia — service worker
   IMPORTANTE: a cada atualização, mude VERSAO aqui E VERSAO_APP no index.html.
   Os dois precisam bater. */
var VERSAO = "agua-1.0";

var ESSENCIAIS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png"
];

self.addEventListener("install", function(e){
  e.waitUntil(
    caches.open(VERSAO).then(function(c){ return c.addAll(ESSENCIAIS); })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function(e){
  e.waitUntil(
    caches.keys().then(function(nomes){
      return Promise.all(nomes.map(function(n){
        if(n !== VERSAO) return caches.delete(n);
      }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function(e){
  var req = e.request;
  if(req.method !== "GET") return;

  var url = new URL(req.url);
  var mesmaOrigem = url.origin === self.location.origin;
  var fonte = /fonts\.(googleapis|gstatic)\.com/.test(url.hostname);
  if(!mesmaOrigem && !fonte) return;

  if(req.mode === "navigate"){
    e.respondWith(
      fetch(req).then(function(r){
        var copia = r.clone();
        caches.open(VERSAO).then(function(c){ c.put("./index.html", copia); });
        return r;
      }).catch(function(){ return caches.match("./index.html"); })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function(cacheado){
      var rede = fetch(req).then(function(r){
        if(r && (r.ok || r.type === "opaque")){
          var copia = r.clone();
          caches.open(VERSAO).then(function(c){ c.put(req, copia); });
        }
        return r;
      }).catch(function(){ return cacheado; });
      return cacheado || rede;
    })
  );
});
