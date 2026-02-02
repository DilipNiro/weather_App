# WeatherNow - Version React

Application météo en React créée selon les spécifications du projet avec une architecture moderne et maintenable.

## 🚀 Technologies

- **React** 18.2.0
- **React Router DOM** 7.9.6 (routing)
- **Vite** 5.0.8 (build tool)
- **CSS** (repris de la version statique)

## 📦 Installation

### 1. Installer les dépendances
```bash
npm install
```

### 2. Configuration de la clé API

L'application utilise l'API OpenWeatherMap. Une clé API est déjà configurée dans le fichier `.env` :

```env
VITE_OPENWEATHER_API_KEY=b8de85662e50ad7c752309cc647b81d0
```

**Note** : Cette clé est fournie à titre d'exemple. Pour une utilisation en production, vous devriez :
1. Créer votre propre clé API sur [OpenWeatherMap](https://openweathermap.org/api)
2. Remplacer la valeur dans le fichier `.env`


## 🛠️ Commandes disponibles

### Développement
```bash
npm run dev
```
Lance le serveur de développement sur http://localhost:5173


## 🏗️ Architecture

L'application suit une architecture moderne et organisée avec séparation des responsabilités :

```
src/
├── components/         # Composants réutilisables
│   ├── Header.jsx     # En-tête avec navigation
│   ├── Footer.jsx     # Pied de page
│   ├── SearchBar.jsx  # Barre de recherche
│   ├── WeatherCard.jsx # Carte d'affichage météo
│   └── HistoryList.jsx # Liste de l'historique
│
├── pages/             # Pages de l'application
│   ├── HomePage.jsx   # Page d'accueil (recherche météo)
│   └── HistoryPage.jsx # Page historique
│
├── hooks/             # Custom hooks React
│   ├── useLocalStorage.js # Hook pour synchroniser avec localStorage
│   ├── useWeather.js      # Hook pour la logique météo
│   └── useHistory.js      # Hook pour gérer l'historique
│
├── services/          # Services et API
│   └── weatherService.js # Service API OpenWeatherMap
│
├── utils/             # Utilitaires et constantes
│   └── constants.js   # Constantes de l'application
│
├── App.jsx           # Composant racine avec routing
├── App.css           # Styles globaux
└── main.jsx          # Point d'entrée
```

### 🧩 Composants

- **`Header`** : Navigation avec React Router (NavLink)
- **`Footer`** : Pied de page avec crédits
- **`SearchBar`** : Formulaire de recherche de ville
- **`WeatherCard`** : Affichage conditionnel des données météo
- **`HistoryList`** : Liste interactive de l'historique

### 📄 Pages

- **`HomePage`** : Page principale avec recherche météo
- **`HistoryPage`** : Page dédiée à l'historique des recherches

### 🪝 Custom Hooks

- **`useLocalStorage(key, initialValue)`** : Synchronise un état avec localStorage
- **`useWeather()`** : Gère l'état de la météo (data, error, loading, search)
- **`useHistory()`** : Gère l'historique (history, add, clear)

### 🔧 Services

- **`weatherService.js`** :
  - `fetchWeather(city)` : Appel API OpenWeatherMap
  - `getApiErrorMessage(status)` : Messages d'erreur personnalisés

### 🛣️ Routing

L'application utilise React Router v7 avec :
- **`BrowserRouter`** : Router principal
- **`Routes/Route`** : Définition des routes
- **`NavLink`** : Navigation avec style actif automatique


**Routes disponibles :**
- `/` : Page d'accueil
- `/historique` : Page historique
- `/?city=Paris` : Recherche directe d'une ville

## 🎯 Gestion de l'État

### Hooks React utilisés (conformément au context.md)

- **`useState`** : États locaux des composants
- **`useEffect`** : Effets de bord (API, localStorage)
- **`useCallback`** : Mémorisation des fonctions
- **`useSearchParams`** : Paramètres d'URL
- **`useNavigate`** : Navigation

### Flux de données

1. **HomePage** utilise `useWeather()` pour la recherche
2. **HomePage** utilise `useHistory()` pour enregistrer les recherches
3. **HistoryPage** lit l'historique via `useHistory()`
4. Clic sur une ville → Navigation vers `/?city=NomVille`
5. HomePage détecte le paramètre et lance la recherche

## 🌐 API

Service centralisé dans `weatherService.js` :
- Endpoint : `https://api.openweathermap.org/data/2.5/weather`
- Paramètres : ville, unités métriques, langue française
- Gestion des erreurs : messages personnalisés par code HTTP

## 💾 Persistance

Gestion automatique via `useLocalStorage` :
- Sauvegarde en temps réel
- Limite de 10 recherches
- Gestion des erreurs de parsing

## ✨ Fonctionnalités

- ✅ Recherche météo par ville
- ✅ Affichage des données (température, ressenti, humidité, vent, pression)
- ✅ Gestion des erreurs avec messages personnalisés
- ✅ Historique persistant avec LocalStorage
- ✅ Navigation entre pages avec React Router
- ✅ URLs avec paramètres (partage de recherches)
- ✅ Chargement de Paris par défaut
- ✅ Design responsive (Mobile First)

## 🎨 Design

Design identique à la version statique :
- Mobile First avec Flexbox/Grid
- Dégradés et effets modernes
- Police Roboto
- Thème sombre avec accents bleus
- Navigation avec hover et état actif


