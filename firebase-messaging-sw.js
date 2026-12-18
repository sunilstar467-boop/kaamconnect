
/* KaamConnect - Single Firebase Messaging Service Worker */

importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBW1Kwg9NcLI0-SktQ7zabNvSS39MsGuP0",
  authDomain: "kaamconnect-1e376.firebaseapp.com",
  projectId: "kaamconnect-1e376",
  storageBucket: "kaamconnect-1e376.firebasestorage.app",
  messagingSenderId: "439599170063",
  appId: "1:439599170063:web:d268b5750eb89ec37c597a"
});

const messaging = firebase.messaging();

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

messaging.onBackgroundMessage((payload) => {
  const notification = payload.notification || {};
  const data = payload.data || {};

  // FCM automatically displays notification payloads.
  // Manually display only data-only messages.
  if (payload.notification) return;

  const title = data.title || "KaamConnect";

  return self.registration.showNotification(title, {
    body: data.body || "आपके अकाउंट में नया अपडेट आया है।",
    icon: "./icon-192.png",
    vibrate: [200, 100, 200],
    tag: data.tag || "kaamconnect-update",
    data: {
      url: data.url || self.registration.scope
    }
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const target = new URL(
    event.notification.data?.url || "./",
    self.registration.scope
  ).href;

  event.waitUntil((async () => {
    const clientsList = await self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    });

    for (const client of clientsList) {
      if (client.url.startsWith(self.registration.scope)) {
        await client.focus();
        if (client.url !== target) {
          await client.navigate(target);
        }
        return;
      }
    }

    await self.clients.openWindow(target);
  })());
});
