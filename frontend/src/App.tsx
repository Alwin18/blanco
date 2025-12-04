import './App.css'
import { MyName, CreateUser, GetAllUsers } from '../wailsjs/go/backend/App'
import { useState, useEffect } from 'react'
import { models } from '../wailsjs/go/models'

function App() {
  const [name, setName] = useState<string>('')
  const [users, setUsers] = useState<models.User[]>([])
  const [newUserName, setNewUserName] = useState('')
  const [newUserEmail, setNewUserEmail] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    MyName().then(setName)
    loadUsers()
  }, [])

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

  return (
    <div className="container">
      <h1 className='bg-red-400'>BLANCO</h1>
      <h2>{name}</h2>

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
