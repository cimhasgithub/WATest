// Service Worker for Jump Tracker
// Helps keep the app running when screen is off

const CACHE_NAME = 'jump-tracker-v1';

// Install event
self.addEventListener('install', (event) => {
    console.log('Service Worker installed');
    self.skipWaiting();
});

// Activate event
self.addEventListener('activate', (event) => {
    console.log('Service Worker activated');
    event.waitUntil(clients.claim());
});

// Keep alive - periodically ping to prevent suspension
self.addEventListener('message', (event) => {
    if (event.data === 'keepalive') {
        // Respond to keep connection active
        event.ports[0].postMessage('alive');
    }
});

// Fetch event - pass through for this simple app
self.addEventListener('fetch', (event) => {
    event.respondWith(fetch(event.request));
});
