function WeatherCard({ weatherData, error, loading }) {
  // Affichage conditionnel selon l'état
  if (loading) {
    return (
      <div className="weather-info">
        <p className="weather-placeholder">Chargement…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="weather-info">
        <p className="weather-error">{error}</p>
      </div>
    )
  }

  if (!weatherData) {
    return (
      <div className="weather-info">
        <p className="weather-placeholder">Recherchez une ville pour afficher la météo.</p>
      </div>
    )
  }

  // Extraction des données
  const { name, sys, main, weather, wind } = weatherData
  const weatherDesc = weather && weather[0] ? weather[0].description : ''
  const iconCode = weather && weather[0] ? weather[0].icon : ''
  const iconUrl = iconCode ? `https://openweathermap.org/img/wn/${iconCode}@2x.png` : ''
  const feelsLike = main && typeof main.feels_like === 'number' ? Math.round(main.feels_like) : null
  const temp = main && typeof main.temp === 'number' ? Math.round(main.temp) : null
  const humidity = main && typeof main.humidity === 'number' ? main.humidity : null
  const pressure = main && typeof main.pressure === 'number' ? main.pressure : null
  const windKmh = wind && typeof wind.speed === 'number' ? Math.round(wind.speed * 3.6) : null

  return (
    <div className="weather-info">
      <div className="weather-icon-wrap" role="img" aria-label={weatherDesc || 'Icône météo'}>
        {iconUrl && <img src={iconUrl} alt={weatherDesc} />}
      </div>
      <p className="weather-temp">{temp !== null ? `${temp}°C` : '--'}</p>
      <p className="weather-city">
        {name || 'Ville inconnue'}{sys && sys.country ? `, ${sys.country}` : ''}
      </p>
      <p className="weather-desc">{weatherDesc}</p>
      <div className="weather-extra">
        <span>Ressenti : {feelsLike !== null ? `${feelsLike}°C` : '--'}</span>
        <span>Pression : {pressure !== null ? `${pressure} hPa` : '--'}</span>
      </div>
      <div className="weather-stats" aria-label="Informations complémentaires">
        <div className="stat">
          <span className="stat-icon" aria-hidden="true">💧</span>
          <div>
            <p className="stat-value">{humidity !== null ? `${humidity}%` : '--'}</p>
            <p className="stat-label">Humidité</p>
          </div>
        </div>
        <div className="stat">
          <span className="stat-icon" aria-hidden="true">🍃</span>
          <div>
            <p className="stat-value">{windKmh !== null ? `${windKmh} km/h` : '--'}</p>
            <p className="stat-label">Vent</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard
