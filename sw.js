/* A small service worker so the site opens from her home screen even on a
   weak connection. Nothing private is kept here: private.json is never cached. */

/* OneSignal's push worker lives inside this one, so a notification can wake
   the site without a second service worker fighting for the same scope */
try {
  importScripts("./OneSignalSDK.sw.js?v=160901");
} catch (err) {
  importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
}

var CACHE = "nye-shell-v3";
var SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./content.json",
  "./manifest.json",
  "./tree.webp",
  "./gift.jpg",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(SHELL.map(function (u) {
        return c.add(new Request(u, { cache: "reload" })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) {
        return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== location.origin) return;
  /* her letter and her words are fetched fresh or not at all */
  if (/private\.json$/.test(url.pathname)) return;

  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        return hit || caches.match("./index.html");
      });
    })
  );
});
