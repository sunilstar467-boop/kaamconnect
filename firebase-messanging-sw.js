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
  self.registration.showNotification(
    payload.notification?.title || "KaamConnect",
    {
      body: payload.notification?.body || "आपके लिए नया मैसेज आया है।",
      icon: "./icon-192.png"
    }
  );
});
