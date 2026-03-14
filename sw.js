const CACHE_NAME = "juego-cache-v2";

const urlsToCache = [
"./",
"./index.html",
"./manifest.json",

// scripts
"./main.js",
"./carga.js",
"./inicio.js",
"./juego.js",

// imagenes del juego
"./1.png",
"./2.png",
"./3.png",
"./fondo.jpg",

// iconos de la app
"./icon-192.png",
"./icon-512.png"
];

// instalar service worker
self.addEventListener("install", (event) => {

event.waitUntil(
caches.open(CACHE_NAME).then((cache) => {
console.log("Cache abierto");
return cache.addAll(urlsToCache);
})
);

});

// activar service worker
self.addEventListener("activate", (event) => {

event.waitUntil(
caches.keys().then((cacheNames) => {
return Promise.all(
cacheNames.map((cache) => {
if (cache !== CACHE_NAME) {
return caches.delete(cache);
}
})
);
})
);

});

// interceptar peticiones
self.addEventListener("fetch", (event) => {

event.respondWith(

caches.match(event.request).then((response) => {

if (response) {
return response;
}

return fetch(event.request);

})

);

});
