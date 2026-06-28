const NodeCache = require("node-cache");

// Cache expires after 60 seconds
const cache = new NodeCache({
    stdTTL: 60,
    checkperiod: 120
});

// Save data to cache
const setCache = (key, value) => {
    cache.set(key, value);
};

// Get data from cache
const getCache = (key) => {
    return cache.get(key);
};

// Remove a specific cache entry
const deleteCache = (key) => {
    cache.del(key);
};

// Clear all cache
const clearCache = () => {
    cache.flushAll();
};

module.exports = {
    setCache,
    getCache,
    deleteCache,
    clearCache
};