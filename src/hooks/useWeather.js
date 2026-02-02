import { useState } from 'react'
import { fetchWeather } from '../services/weatherService'

/**
 * Custom hook pour gérer l'état de la météo
 * @returns {Object} État et fonctions liées à la météo
 */
export function useWeather() {
  const [weatherData, setWeatherData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const searchWeather = async (city) => {
    if (!city.trim()) {
      setError('Veuillez entrer le nom d\'une ville.')
      return null
    }

    setLoading(true)
    setError(null)

    try {
      const data = await fetchWeather(city)
      setWeatherData(data)
      setError(null)
      return data
    } catch (err) {
      setError(err.message || 'Erreur inconnue lors de la récupération des données.')
      setWeatherData(null)
      return null
    } finally {
      setLoading(false)
    }
  }

  return {
    weatherData,
    error,
    loading,
    searchWeather
  }
}
