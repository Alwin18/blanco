import './App.css'
import { MyName, GetAllUsers, CreateUser, Logout, IsAuthenticated, GetCurrentUser } from '../wailsjs/go/backend/App'
import { useState, useEffect } from 'react'
import { models } from '../wailsjs/go/models'
import Auth from './components/Auth'

function App() {
  const [name, setName] = useState<string>('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUser, setCurrentUser] = useState<models.User | null>(null)
  const [users, setUsers] = useState<models.User[]>([])
  const [newUserName, setNewUserName] = useState('')
  const [newUserEmail, setNewUserEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    initApp()
  }, [])

  const initApp = async () => {
    try {
      setName(await MyName())
      const authStatus = await IsAuthenticated()
      setIsAuthenticated(authStatus)

      if (authStatus) {
        const user = await GetCurrentUser()
        setCurrentUser(user)
        await loadUsers()
      }
    } catch (err) {
      console.error('Init error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLoginSuccess = async () => {
    await initApp()
  }

  const handleLogout = async () => {
    try {
      const response = await Logout()
      setMessage(response)
      setIsAuthenticated(false)
      setCurrentUser(null)
      setUsers([])
    } catch (err: any) {
      setMessage(`Error: ${err}`)
    }
  }

  const loadUsers = async () => {
    try {
      const result = await GetAllUsers()
      setUsers(result)
    } catch (err) {
      console.error('Failed to load users:', err)
    }
  }

  const handleCreateUser = async () => {
    try {
      const result = await CreateUser(newUserName, newUserEmail)
      setMessage(result)
      setNewUserName('')
      setNewUserEmail('')
      await loadUsers()
    } catch (err: any) {
      setMessage(`Error: ${err}`)
    }
  }

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Auth onLoginSuccess={handleLoginSuccess} />
  }

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1 className='app-title'>BLANCO</h1>
          <h2 className='app-subtitle'>{name}</h2>
        </div>
        <div className="user-info">
          <span className="user-name">👤 {currentUser?.name}</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>

      <div className="section">
        <h3>Create New User</h3>
        <div className="form">
          <input
            type="text"
            placeholder="Name"
            value={newUserName}
            onChange={(e) => setNewUserName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            value={newUserEmail}
            onChange={(e) => setNewUserEmail(e.target.value)}
          />
          <button onClick={handleCreateUser}>Add User</button>
        </div>
        {message && <p className="message">{message}</p>}
      </div>

      <div className="section">
        <h3>Users List ({users.length})</h3>
        <div className="users-list">
          {users.length === 0 ? (
            <p>No users yet. Create one above!</p>
          ) : (
            users.map((user) => (
              <div key={user.id} className="user-card">
                <strong>{user.name}</strong>
                <span>{user.email}</span>
                <small>ID: {user.id}</small>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default App
