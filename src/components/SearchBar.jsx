import { useState } from 'react'

function SearchBar({ onSearch }) {
  const [city, setCity] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmedCity = city.trim()

    if (!trimmedCity) {
      return
    }

    onSearch(trimmedCity)
  }

  return (
    <form className="search-form" onSubmit={handleSubmit} aria-label="Recherche de ville">
      <label htmlFor="city-input" className="visually-hidden">Ville</label>
      <div className="search-row">
        <input
          id="city-input"
          type="search"
          className="city-input"
          placeholder="Entrez une ville (ex : Paris)"
          autoComplete="off"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button
          className="search-btn"
          type="submit"
          aria-label="Rechercher la météo"
        >
          <span aria-hidden="true">🔍</span>
          <span className="visually-hidden">Rechercher</span>
        </button>
      </div>
    </form>
  )
}

export default SearchBar
