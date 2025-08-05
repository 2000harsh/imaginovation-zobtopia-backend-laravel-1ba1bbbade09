importScripts('https://www.gstatic.com/firebasejs/10.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.0.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBvIkMZi9D-08SDJtGt2NniMh3c7N1C6Xs",
  projectId: "zobtopia-b46b2",
  messagingSenderId: "2848347520",
  appId: "1:2848347520:web:c3203d199b11bfbcd4dd65",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
    icon: '/icon.png',
  });
});
