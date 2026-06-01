const Cache_Name = "videojuego-primera-persona-RAVA";

//SE REGISTRA LOS ARCHIVOS INDICADOS EN LA CACHE DEL SERVIDOR
self.addEventListener('install',event=>{
    event.waitUntil((async()=>{
        const cache = await caches.open(Cache_Name);
        cache.add([
            './',
            './index.html',
            './js/script.js',
            './css/style.css'
        ]);
    }));
});

//SE CONSULTAN LOS ARCHIVOS CACHEADOS CUANDO ES NECESARIO (el navegador tomará la desisción)
self.addEventListener('fetch',(event)=>{
    event.respondWith((new Promise((resolve,reject)=>{
        fetch(event.request).then(resolve).catch(reject);
    })));
});