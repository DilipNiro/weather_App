import { useNavigate } from 'react-router-dom'
import HistoryList from '../components/HistoryList'
import { useHistory } from '../hooks/useHistory'

function HistoryPage() {
  const { history, clearHistory } = useHistory()
  const navigate = useNavigate()

  const handleSelectCity = (city) => {
    // Naviguer vers la page d'accueil avec la ville en paramètre de requête
    navigate(`/?city=${encodeURIComponent(city)}`)
  }

  return (
    <>
      <h2>Historique des recherches</h2>
      <HistoryList
        history={history}
        onSelectCity={handleSelectCity}
        onClearHistory={clearHistory}
      />
    </>
  )
}

export default HistoryPage
