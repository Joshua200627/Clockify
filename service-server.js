self.addEventListener("install", function (e) {
    e.waitUntil(
    caches.open("Clockify Alarm").then(function(cache){
        return cache.addAll(["index.html"])
    })
);
})