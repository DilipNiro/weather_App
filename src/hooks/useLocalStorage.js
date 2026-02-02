import { useState, useEffect } from 'react'

/**
 * Custom hook pour synchroniser un état avec le localStorage
 * @param {string} key - Clé du localStorage
 * @param {*} initialValue - Valeur initiale par défaut
 * @returns {[*, Function]} Tuple [valeur, setter]
 */
export function useLocalStorage(key, initialValue) {
  // Récupération de la valeur initiale depuis le localStorage
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error)
      return initialValue
    }
  })

  // Synchronisation avec le localStorage à chaque modification
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch (error) {
      console.error(`Error saving ${key} to localStorage:`, error)
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}
