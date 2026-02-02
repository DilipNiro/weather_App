import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import WeatherCard from '../components/WeatherCard'
import { useWeather } from '../hooks/useWeather'
import { useHistory } from '../hooks/useHistory'
import { DEFAULT_CITY } from '../utils/constants'

function HomePage() {
  const { weatherData, error, loading, searchWeather } = useWeather()
  const { addToHistory } = useHistory()
  const [searchParams] = useSearchParams()

  // Charger la météo au démarrage ou quand une ville est passée en paramètre
  useEffect(() => {
    const cityFromParams = searchParams.get('city')
    if (cityFromParams) {
      handleSearch(cityFromParams)
    } else {
      handleSearch(DEFAULT_CITY)
    }
  }, [searchParams])

  const handleSearch = async (city) => {
    const data = await searchWeather(city)
    if (data) {
      addToHistory(city, data)
    }
  }

  return (
    <div className="weather-panel">
      <SearchBar onSearch={handleSearch} />
      <WeatherCard weatherData={weatherData} error={error} loading={loading} />
    </div>
  )
}

export default HomePage
