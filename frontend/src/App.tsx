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
      <div className="flex flex-col justify-center items-center min-h-screen gap-4">
        <div className="w-16 h-16 border-2 border-dashed rounded-full animate-spin"></div>
        <p>Loading...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Auth onLoginSuccess={handleLoginSuccess} />
  }

  return (
    <div className="w-full m-auto p-8">
      <div className="flex justify-between items-center mb-8 p-6 bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
        <div>
          <h1 className='text-3xl font-bold m-0 bg-linear-to-br from-indigo-400 to-purple-600 bg-clip-text text-transparent'>BLANCO</h1>
          <h2 className='text-base text-gray-500 mt-1 mb-0 font-medium'>{name}</h2>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-semibold text-gray-700 text-[0.95rem]">👤 {currentUser?.name}</span>
          <button onClick={handleLogout} className="px-5 py-2 bg-red-500 text-white rounded-md cursor-pointer font-semibold text-[0.9rem]
         transition-all duration-300
         hover:bg-red-600 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(239,68,68,0.3)]">
            Logout
          </button>
        </div>
      </div>

      <div className="mt-6 p-6 bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
        <h3 className='mt-0 text-gray-800 text-xl'>Create New User</h3>
        <div className="flex gap-3 mb-4 flex-wrap">
          <input
            className='flex-1 min-w-[200px] p-3 border-2 border-gray-200 rounded-lg text-[0.95rem]
         transition-all duration-300
         focus:outline-none focus:border-indigo-400
         focus:shadow-[0_0_0_3px_rgba(102,126,234,0.1)]'
            type="text"
            placeholder="Name"
            value={newUserName}
            onChange={(e) => setNewUserName(e.target.value)}
          />
          <input
            className='flex-1 min-w-[200px] p-3 border-2 border-gray-200 rounded-lg text-[0.95rem]
         transition-all duration-300
         focus:outline-none focus:border-indigo-400
         focus:shadow-[0_0_0_3px_rgba(102,126,234,0.1)]'
            type="email"
            placeholder="Email"
            value={newUserEmail}
            onChange={(e) => setNewUserEmail(e.target.value)}
          />
          <button className='py-3 px-6 bg-[linear-gradient(135deg,#667eea_0%,#764ba2_100%)] text-white
         rounded-lg cursor-pointer font-semibold text-[0.95rem]
         transition-all duration-300
         hover:-translate-y-0.5
         hover:shadow-[0_10px_20px_rgba(102,126,234,0.3)]' onClick={handleCreateUser}>Add User</button>
        </div>
        {message && <p className="p-3.5 bg-blue-100 border-l-4 border-blue-500 rounded-md mt-4 text-sm animate-slideIn">{message}</p>}
      </div>

      <div className="mt-6 p-6 bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
        <h3 className='mt-0 text-gray-800 text-xl'>Users List ({users.length})</h3>
        <div className="flex flex-col gap-3 max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
          {users.length === 0 ? (
            <p>No users yet. Create one above!</p>
          ) : (
            users.map((user) => (
              <div key={user.id} className="flex flex-col gap-1 p-4 bg-gray-50 border border-gray-300 rounded-lg transition-all hover:border-indigo-500 hover:translate-x-1 hover:shadow-md">
                <strong className='text-base text-gray-800'>{user.name}</strong>
                <span className='text-gray-500 text-sm'>{user.email}</span>
                <small className='text-gray-400 text-xs mt-1'>ID: {user.id}</small>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default App
