// ClimateAdapt Kenya - Service Worker for Offline Functionality

const CACHE_NAME = 'climateadapt-v1.0.0';
const OFFLINE_URL = '/offline.html';

// Files to cache for offline use
const CACHE_FILES = [
    '/',
    '/index.html',
    '/styles.css',
    '/app.js',
    '/data.js',
    '/manifest.json',
    '/offline.html',
    // External resources (will be cached when first accessed)
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

// Install event - cache essential files
self.addEventListener('install', event => {
    console.log('Service Worker installing...');
    
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Caching essential files...');
                return cache.addAll(CACHE_FILES);
            })
            .then(() => {
                console.log('Service Worker installed successfully');
                return self.skipWaiting();
            })
            .catch(error => {
                console.error('Service Worker installation failed:', error);
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
    console.log('Service Worker activating...');
    
    event.waitUntil(
        caches.keys()
            .then(cacheNames => {
                return Promise.all(
                    cacheNames.map(cacheName => {
                        if (cacheName !== CACHE_NAME) {
                            console.log('Deleting old cache:', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            })
            .then(() => {
                console.log('Service Worker activated successfully');
                return self.clients.claim();
            })
    );
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', event => {
    // Skip non-GET requests
    if (event.request.method !== 'GET') {
        return;
    }

    // Skip requests to external APIs that shouldn't be cached
    if (event.request.url.includes('api.') || 
        event.request.url.includes('analytics') ||
        event.request.url.includes('tracking')) {
        return;
    }

    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Return cached version if available
                if (response) {
                    console.log('Serving from cache:', event.request.url);
                    return response;
                }

                // Otherwise, fetch from network
                return fetch(event.request)
                    .then(response => {
                        // Don't cache non-successful responses
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }

                        // Clone the response for caching
                        const responseToCache = response.clone();

                        // Cache successful responses for future offline use
                        caches.open(CACHE_NAME)
                            .then(cache => {
                                // Only cache certain types of files
                                const url = new URL(event.request.url);
                                const shouldCache = 
                                    url.pathname.endsWith('.html') ||
                                    url.pathname.endsWith('.css') ||
                                    url.pathname.endsWith('.js') ||
                                    url.pathname.endsWith('.json') ||
                                    url.pathname.endsWith('.png') ||
                                    url.pathname.endsWith('.jpg') ||
                                    url.pathname.endsWith('.jpeg') ||
                                    url.pathname.endsWith('.svg') ||
                                    url.pathname.endsWith('.woff') ||
                                    url.pathname.endsWith('.woff2');

                                if (shouldCache) {
                                    console.log('Caching new resource:', event.request.url);
                                    cache.put(event.request, responseToCache);
                                }
                            });

                        return response;
                    })
                    .catch(error => {
                        console.log('Network request failed, checking cache:', event.request.url);
                        
                        // If it's a navigation request and we're offline, show offline page
                        if (event.request.mode === 'navigate') {
                            return caches.match(OFFLINE_URL);
                        }

                        // For other requests, return a custom offline response
                        if (event.request.url.endsWith('.json')) {
                            return new Response(
                                JSON.stringify({
                                    offline: true,
                                    message: 'You are offline. Some data may not be available.',
                                    timestamp: new Date().toISOString()
                                }),
                                {
                                    headers: { 'Content-Type': 'application/json' }
                                }
                            );
                        }

                        // For other file types, return a generic offline response
                        return new Response(
                            'You are offline. This content is not available.',
                            {
                                headers: { 'Content-Type': 'text/plain' }
                            }
                        );
                    });
            })
    );
});

// Background sync for offline actions
self.addEventListener('sync', event => {
    console.log('Background sync triggered:', event.tag);

    if (event.tag === 'user-progress-sync') {
        event.waitUntil(syncUserProgress());
    } else if (event.tag === 'community-post-sync') {
        event.waitUntil(syncCommunityPosts());
    }
});

// Sync user progress when back online
async function syncUserProgress() {
    try {
        const userProgress = await getStoredUserProgress();
        if (userProgress && Object.keys(userProgress).length > 0) {
            // In a real app, this would sync with the server
            console.log('Syncing user progress:', userProgress);
            
            // For now, just log the sync
            // In production, you would send this data to your server
            const response = await fetch('/api/sync-progress', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userProgress)
            });

            if (response.ok) {
                console.log('User progress synced successfully');
                // Clear local offline changes after successful sync
                localStorage.removeItem('offlineProgressChanges');
            }
        }
    } catch (error) {
        console.error('Failed to sync user progress:', error);
    }
}

// Sync community posts when back online
async function syncCommunityPosts() {
    try {
        const offlinePosts = await getStoredOfflinePosts();
        if (offlinePosts && offlinePosts.length > 0) {
            console.log('Syncing community posts:', offlinePosts);
            
            // In a real app, this would sync with the server
            for (const post of offlinePosts) {
                try {
                    const response = await fetch('/api/community-posts', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(post)
                    });

                    if (response.ok) {
                        console.log('Post synced successfully:', post.id);
                        // Remove from offline storage after successful sync
                        removeOfflinePost(post.id);
                    }
                } catch (error) {
                    console.error('Failed to sync post:', post.id, error);
                }
            }
        }
    } catch (error) {
        console.error('Failed to sync community posts:', error);
    }
}

// Helper function to get stored user progress
function getStoredUserProgress() {
    return new Promise((resolve) => {
        // Get from IndexedDB or localStorage
        const progress = localStorage.getItem('userProgress');
        resolve(progress ? JSON.parse(progress) : {});
    });
}

// Helper function to get stored offline posts
function getStoredOfflinePosts() {
    return new Promise((resolve) => {
        const posts = localStorage.getItem('offlineCommunityPosts');
        resolve(posts ? JSON.parse(posts) : []);
    });
}

// Helper function to remove offline post after sync
function removeOfflinePost(postId) {
    const offlinePosts = JSON.parse(localStorage.getItem('offlineCommunityPosts') || '[]');
    const filteredPosts = offlinePosts.filter(post => post.id !== postId);
    localStorage.setItem('offlineCommunityPosts', JSON.stringify(filteredPosts));
}

// Push notification handling
self.addEventListener('push', event => {
    console.log('Push notification received:', event);

    const options = {
        body: 'New climate advisory available for your region',
        icon: '/icon-192x192.png',
        badge: '/icon-192x192.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'explore',
                title: 'View Advisory',
                icon: '/icon-192x192.png'
            },
            {
                action: 'close',
                title: 'Close',
                icon: '/icon-192x192.png'
            }
        ]
    };

    if (event.data) {
        const data = event.data.json();
        options.body = data.message || options.body;
        options.data = { ...options.data, ...data };
    }

    event.waitUntil(
        self.registration.showNotification('ClimateAdapt Kenya', options)
    );
});

// Notification click handling
self.addEventListener('notificationclick', event => {
    console.log('Notification clicked:', event);

    event.notification.close();

    if (event.action === 'explore') {
        // Open the app and navigate to relevant section
        event.waitUntil(
            clients.openWindow('/?section=dashboard')
        );
    } else if (event.action === 'close') {
        // Just close the notification
        return;
    } else {
        // Default action - open the app
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// Message handling from main thread
self.addEventListener('message', event => {
    console.log('Service Worker received message:', event.data);

    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    } else if (event.data && event.data.type === 'CACHE_MODULE') {
        // Cache a specific module for offline use
        const moduleData = event.data.module;
        cacheModuleOffline(moduleData);
    }
});

// Cache module for offline use
async function cacheModuleOffline(moduleData) {
    try {
        const cache = await caches.open(CACHE_NAME);
        
        // Cache module content
        const moduleUrl = `/modules/${moduleData.id}`;
        const response = new Response(JSON.stringify(moduleData), {
            headers: { 'Content-Type': 'application/json' }
        });
        
        await cache.put(moduleUrl, response);
        console.log('Module cached for offline use:', moduleData.id);
        
        // Notify main thread that caching is complete
        self.clients.matchAll().then(clients => {
            clients.forEach(client => {
                client.postMessage({
                    type: 'MODULE_CACHED',
                    moduleId: moduleData.id
                });
            });
        });
    } catch (error) {
        console.error('Failed to cache module:', error);
    }
}

// Periodic background sync for weather data
self.addEventListener('periodicsync', event => {
    if (event.tag === 'weather-update') {
        event.waitUntil(updateWeatherData());
    }
});

// Update weather data in background
async function updateWeatherData() {
    try {
        console.log('Updating weather data in background...');
        
        // In a real app, this would fetch fresh weather data
        // For now, we'll just log the sync
        const response = await fetch('/api/weather-update', {
            method: 'GET',
            headers: {
                'Cache-Control': 'no-cache'
            }
        });

        if (response.ok) {
            const weatherData = await response.json();
            
            // Store updated weather data
            const cache = await caches.open(CACHE_NAME);
            await cache.put('/api/weather', new Response(JSON.stringify(weatherData)));
            
            console.log('Weather data updated successfully');
            
            // Notify main thread of weather update
            self.clients.matchAll().then(clients => {
                clients.forEach(client => {
                    client.postMessage({
                        type: 'WEATHER_UPDATED',
                        data: weatherData
                    });
                });
            });
        }
    } catch (error) {
        console.error('Failed to update weather data:', error);
    }
}

// Handle app updates
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'UPDATE_AVAILABLE') {
        // Notify all clients about the update
        self.clients.matchAll().then(clients => {
            clients.forEach(client => {
                client.postMessage({
                    type: 'UPDATE_AVAILABLE',
                    version: event.data.version
                });
            });
        });
    }
});

console.log('ClimateAdapt Kenya Service Worker loaded successfully');
