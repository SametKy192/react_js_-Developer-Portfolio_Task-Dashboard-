const DB_PREFIX = 'devsuite_';

export const db = {
  get(key, defaultValue = null) {
    try {
      const data = localStorage.getItem(DB_PREFIX + key);
      if (!data) return defaultValue;
      return JSON.parse(data);
    } catch (e) {
      console.warn('Error reading from localStorage, parsing fallback', e);
      return defaultValue;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(DB_PREFIX + key, JSON.stringify(value));
    } catch (e) {
      console.warn('Error writing to localStorage', e);
    }
  }
};
