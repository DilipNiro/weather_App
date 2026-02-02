import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEY, HISTORY_LIMIT } from '../utils/constants'

/**
 * Custom hook pour gérer l'historique des recherches
 * @returns {Object} Historique et fonctions de gestion
 */
export function useHistory() {
  const [history, setHistory] = useLocalStorage(STORAGE_KEY, [])

  const addToHistory = useCallback((city, data) => {
    const entry = {
      city: city,
      timestamp: new Date().toISOString(),
      temp: data && data.main ? Math.round(data.main.temp) : null,
      country: data && data.sys ? data.sys.country : null
    }

    setHistory((prevHistory) => {
      // Éviter les doublons : si même ville que la dernière entrée, mettre à jour
      if (prevHistory.length && prevHistory[0].city.toLowerCase() === city.toLowerCase()) {
        const updatedHistory = [...prevHistory]
        updatedHistory[0] = entry
        return updatedHistory
      } else {
        const newHistory = [entry, ...prevHistory]
        if (newHistory.length > HISTORY_LIMIT) {
          newHistory.pop()
        }
        return newHistory
      }
    })
  }, [setHistory])

  const clearHistory = useCallback(() => {
    if (window.confirm('Effacer tout l\'historique ?')) {
      setHistory([])
      window.localStorage.removeItem(STORAGE_KEY)
    }
  }, [setHistory])

  return {
    history,
    addToHistory,
    clearHistory
  }
}
