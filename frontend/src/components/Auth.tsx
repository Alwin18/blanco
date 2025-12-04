import { useState } from 'react'
import { Register, Login } from '../../wailsjs/go/backend/App'
import './Auth.css'

interface AuthProps {
    onLoginSuccess: () => void
}

export default function Auth({ onLoginSuccess }: AuthProps) {
    const [isLogin, setIsLogin] = useState(true)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setMessage('')
        setIsLoading(true)

        try {
            if (isLogin) {
                // Login
                const response = await Login(email, password)
                setMessage(response.message)
                // Clear form
                setEmail('')
                setPassword('')
                // Notify parent component
                onLoginSuccess()
            } else {
                // Register
                const response = await Register(name, email, password)
                setMessage(response)
                // Clear form
                setName('')
                setEmail('')
                setPassword('')
                // Switch to login after successful registration
                setTimeout(() => {
                    setIsLogin(true)
                    setMessage('You can now login with your credentials')
                }, 2000)
            }
        } catch (err: any) {
            setMessage(`Error: ${err}`)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1 className="auth-title">BLANCO</h1>
                <p className="auth-subtitle">
                    {isLogin ? 'Welcome back!' : 'Create your account'}
                </p>

                <div className="auth-tabs">
                    <button
                        className={`auth-tab ${isLogin ? 'active' : ''}`}
                        onClick={() => {
                            setIsLogin(true)
                            setMessage('')
                        }}
                    >
                        Login
                    </button>
                    <button
                        className={`auth-tab ${!isLogin ? 'active' : ''}`}
                        onClick={() => {
                            setIsLogin(false)
                            setMessage('')
                        }}
                    >
                        Register
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    {!isLogin && (
                        <div className="form-group">
                            <label>Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your name"
                                required
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            minLength={6}
                            required
                        />
                    </div>

                    <button type="submit" className="auth-button" disabled={isLoading}>
                        {isLoading ? 'Please wait...' : isLogin ? 'Login' : 'Register'}
                    </button>
                </form>

                {message && (
                    <div className={`auth-message ${message.includes('Error') ? 'error' : 'success'}`}>
                        {message}
                    </div>
                )}
            </div>
        </div>
    )
}
