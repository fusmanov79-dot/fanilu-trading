const CACHE_NAME = 'fanilu-pwa-v1';
const urlsToCache = [
  '.',
  'index.html',
  'manifest.json',
  'trading_diary.html',
  'market_analysis.html',
  'psycho_rules.html',
  'discipline_tracker.html',
  'goal_ladder.html',
  'expected_value_calculator.html',
  'compound_interest_goal.html'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(key => {
        if (key !== CACHE_NAME) return caches.delete(key);
      })
    ))
  );
});