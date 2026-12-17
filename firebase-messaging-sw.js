
/* KaamConnect Firebase Cloud Messaging Service Worker */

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

messaging.onBackgroundMessage((payload) => {
  const notification = payload.notification || {};
  const data = payload.data || {};

  const title = notification.title || data.title || "KaamConnect";

  const options = {
    body: notification.body || data.body || "आपके अकाउंट में नया अपडेट आया है।",
    data: { url: data.url || "./" },
    tag: data.tag || "kaamconnect-update"
  };

  if (!payload.notification) {
    return self.registration.showNotification(title, options);
  }
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const target = new URL(
    event.notification.data?.url || "./",
    self.location.origin
  ).href;

  event.waitUntil((async () => {
    const clientsList = await clients.matchAll({
      type: "window",
      includeUncontrolled: true
    });

    for (const client of clientsList) {
      if (client.url.startsWith(self.location.origin)) {
        await client.focus();
        if ("navigate" in client) await client.navigate(target);
        return;
      }
    }

    if (clients.openWindow) await clients.openWindow(target);
  })());
});
