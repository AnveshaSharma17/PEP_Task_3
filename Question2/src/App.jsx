import { useState } from 'react'
import './App.css'
import SearchBar from './components/SearchBar'
import UserProfile from './components/UserProfile'
import RepositoryList from './components/RepositoryList'
import ErrorMessage from './components/ErrorMessage'
import Loading from './components/Loading'

function App() {
  const [user, setUser] = useState(null)
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchGitHubUser = async (username) => {
    setLoading(true)
    setError(null)
    setUser(null)
    setRepos([])

    try {
      // Fetch user profile
      const userResponse = await fetch(`https://api.github.com/users/${username}`)
      
      if (userResponse.status === 404) {
        throw new Error(`User "${username}" not found. Please check the username and try again.`)
      }
      
      if (!userResponse.ok) {
        throw new Error('Failed to fetch user data. Please try again later.')
      }

      const userData = await userResponse.json()

      // Fetch user repositories
      const reposResponse = await fetch(
        `https://api.github.com/users/${username}/repos?sort=created&per_page=5`
      )
      
      if (!reposResponse.ok) {
        throw new Error('Failed to fetch repositories.')
      }

      const reposData = await reposResponse.json()

      setUser(userData)
      setRepos(reposData)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>GitHub User Search</h1>
        <p className="app-subtitle">Search for GitHub users and explore their profiles</p>
      </header>
      
      <main className="app-main">
        <SearchBar onSearch={fetchGitHubUser} />
        
        {loading && <Loading />}
        
        {error && <ErrorMessage message={error} />}
        
        {user && !loading && (
          <>
            <UserProfile user={user} />
            <RepositoryList repos={repos} />
          </>
        )}
        
        {!user && !loading && !error && (
          <div className="welcome-message">
            <p>👋 Enter a GitHub username above to get started!</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
