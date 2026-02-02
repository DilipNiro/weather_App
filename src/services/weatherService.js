const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const API_BASE = 'https://api.openweathermap.org/data/2.5/weather'

/**
 * Obtient un message d'erreur personnalisé selon le code de statut HTTP
 * @param {number} status - Code de statut HTTP
 * @returns {string} Message d'erreur localisé
 */
function getApiErrorMessage(status) {
  switch (status) {
    case 400:
      return 'Requête invalide. Veuillez vérifier le nom de la ville.'
    case 401:
      return 'Clé API invalide ou expirée. Vérifiez votre configuration.'
    case 403:
      return 'Accès refusé par l\'API OpenWeather. Réessayez plus tard.'
    case 404:
      return 'Ville introuvable. Vérifiez l\'orthographe et réessayez.'
    case 429:
      return 'Trop de requêtes envoyées. Patientez quelques instants.'
    case 500:
    case 502:
    case 503:
      return 'Le service météo est momentanément indisponible.'
    default:
      return `Erreur API (${status}). Merci de réessayer plus tard.`
  }
}

/**
 * Récupère les données météo pour une ville donnée
 * @param {string} city - Nom de la ville
 * @returns {Promise<Object>} Données météo de l'API OpenWeatherMap
 * @throws {Error} En cas d'erreur réseau ou API
 */
export async function fetchWeather(city) {
  const url = `${API_BASE}?q=${encodeURIComponent(city)}&units=metric&lang=fr&appid=${API_KEY}`

  try {
    const res = await fetch(url)
    if (!res.ok) {
      const message = getApiErrorMessage(res.status)
      throw new Error(message)
    }
    const data = await res.json()
    return data
  } catch (err) {
    if (err.name === 'TypeError') {
      throw new Error('Connexion impossible. Vérifiez votre réseau puis réessayez.')
    }
    throw err
  }
}
