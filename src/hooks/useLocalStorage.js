import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for managing localStorage with error handling
 * Implements defensive coding to prevent crashes from corrupted or unavailable localStorage
 * 
 * @param {string} key - The localStorage key
 * @param {*} initialValue - The initial value if key doesn't exist
 * @returns {[*, Function]} - [storedValue, setValue] tuple
 */
export const useLocalStorage = (key, initialValue) => {
  // State to store our value
  // Pass initial state function to useState so logic is only executed once
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Check if localStorage is available
      if (typeof window === 'undefined' || !window.localStorage) {
        console.warn('localStorage is not available');
        return initialValue;
      }

      // Get from local storage by key
      const item = window.localStorage.getItem(key);
      
      // Parse stored json or if none return initialValue
      if (item === null) {
        return initialValue;
      }

      try {
        return JSON.parse(item);
      } catch (parseError) {
        console.error(`Error parsing localStorage key "${key}":`, parseError);
        // If parsing fails, remove corrupted data and return initial value
        window.localStorage.removeItem(key);
        return initialValue;
      }
    } catch (error) {
      // If error also return initialValue
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that
  // persists the new value to localStorage.
  const setValue = useCallback((value) => {
    try {
      // Allow value to be a function so we have same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Save state
      setStoredValue(valueToStore);
      
      // Check if localStorage is available
      if (typeof window !== 'undefined' && window.localStorage) {
        // Save to local storage
        try {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (storageError) {
          // Handle quota exceeded errors or other storage errors
          if (storageError.name === 'QuotaExceededError') {
            console.error('localStorage quota exceeded. Consider cleaning up old data.');
            // Optionally: implement cleanup logic here
          } else {
            console.error(`Error saving to localStorage key "${key}":`, storageError);
          }
        }
      }
    } catch (error) {
      console.error(`Error in setValue for key "${key}":`, error);
    }
  }, [key, storedValue]);

  // Listen for changes in other tabs/windows
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch (error) {
          console.error(`Error parsing storage event for key "${key}":`, error);
        }
      }
    };

    // Only add listener if window is available
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', handleStorageChange);
      return () => window.removeEventListener('storage', handleStorageChange);
    }
  }, [key]);

  return [storedValue, setValue];
};

/**
 * Hook to check localStorage availability
 * @returns {boolean} Whether localStorage is available
 */
export const useLocalStorageAvailable = () => {
  const [isAvailable] = useState(() => {
    try {
      const testKey = '__localStorage_test__';
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(testKey, 'test');
        window.localStorage.removeItem(testKey);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  });

  return isAvailable;
};
