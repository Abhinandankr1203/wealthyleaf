// Cache management service for better performance
class CacheService {
  constructor() {
    this.defaultTTL = 5 * 60 * 1000; // 5 minutes
  }

  // Set data in cache with timestamp
  setCache(key, data, ttl = this.defaultTTL) {
    try {
      const cacheData = {
        data: data,
        timestamp: Date.now(),
        ttl: ttl
      };
      localStorage.setItem(key, JSON.stringify(cacheData));
      console.log(`📦 Cached data for key: ${key}`);
    } catch (error) {
      console.error('Error setting cache:', error);
    }
  }

  // Get data from cache if valid
  getCache(key) {
    try {
      const cachedItem = localStorage.getItem(key);
      if (!cachedItem) return null;

      const cacheData = JSON.parse(cachedItem);
      const now = Date.now();
      
      // Check if cache is still valid
      if (now - cacheData.timestamp < cacheData.ttl) {
        console.log(`📦 Using cached data for key: ${key}`);
        return cacheData.data;
      } else {
        // Cache expired, remove it
        this.clearCache(key);
        console.log(`🗑️ Cache expired for key: ${key}`);
        return null;
      }
    } catch (error) {
      console.error('Error getting cache:', error);
      return null;
    }
  }

  // Clear specific cache
  clearCache(key) {
    try {
      localStorage.removeItem(key);
      console.log(`🗑️ Cleared cache for key: ${key}`);
    } catch (error) {
      console.error('Error clearing cache:', error);
    }
  }

  // Clear all app caches
  clearAllCache() {
    try {
      const keys = [
        'fundExplorerData',
        'fundExplorerTimestamp',
        'investPageFunds',
        'investPageTimestamp',
        'fundComparisonData',
        'fundResearchData'
      ];
      
      keys.forEach(key => {
        localStorage.removeItem(key);
      });
      
      console.log('🗑️ Cleared all app caches');
    } catch (error) {
      console.error('Error clearing all caches:', error);
    }
  }

  // Get cache info
  getCacheInfo() {
    const caches = {};
    const keys = [
      'fundExplorerData',
      'investPageFunds',
      'fundComparisonData',
      'fundResearchData'
    ];

    keys.forEach(key => {
      const cachedItem = localStorage.getItem(key);
      if (cachedItem) {
        try {
          const cacheData = JSON.parse(cachedItem);
          const age = Date.now() - cacheData.timestamp;
          const isValid = age < cacheData.ttl;
          
          caches[key] = {
            size: new Blob([cachedItem]).size,
            age: Math.floor(age / 1000), // in seconds
            valid: isValid,
            ttl: Math.floor(cacheData.ttl / 1000) // in seconds
          };
        } catch (error) {
          caches[key] = { error: 'Invalid cache data' };
        }
      }
    });

    return caches;
  }
}

export const cacheService = new CacheService();
export default cacheService;