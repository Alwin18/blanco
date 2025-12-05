import { useState } from 'react'
import { Register, Login } from '../../wailsjs/go/backend/App'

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

                // Save session token to localStorage
                if (response.sessionToken) {
                    localStorage.setItem('sessionToken', response.sessionToken)
                }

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
        <div className="flex justify-center items-center min-h-screen bg-linear-to-br from-indigo-400 to-purple-600 p-4">
            <div className="bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.3)] p-10 w-full max-w-[450px]">
                <h1 className="text-4xl font-bold text-center mb-2 bg-linear-to-br from-indigo-400 to-purple-600 bg-clip-text text-transparent">BLANCO</h1>
                <p className="text-center text-gray-500 mb-8 text-[1.1rem]">
                    {isLogin ? 'Welcome back!' : 'Create your account'}
                </p>

                <div className="flex gap-2 mb-8 bg-gray-100 rounded-lg p-1">
                    <button
                        className={`flex-1 p-3 bg-transparent rounded-md cursor-pointer font-semibold text-base transition-all duration-300 text-gray-500 ${isLogin ? 'bg-white text-indigo-500 shadow-sm' : ''}`}
                        onClick={() => {
                            setIsLogin(true)
                            setMessage('')
                        }}
                    >
                        Login
                    </button>
                    <button
                        className={`flex-1 p-3 bg-transparent rounded-md cursor-pointer font-semibold text-base transition-all duration-300 text-gray-500 ${!isLogin ? 'bg-white text-indigo-500 shadow-sm' : ''}`}
                        onClick={() => {
                            setIsLogin(false)
                            setMessage('')
                        }}
                    >
                        Register
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    {!isLogin && (
                        <div className="flex flex-col gap-2">
                            <label className='font-semibold text-gray-700 text-[0.9rem]'>Name</label>
                            <input
                                className='p-3.5 border-2 border-gray-200 rounded-lg text-base transition-all duration-300 focus:outline-none focus:border-indigo-400 focus:shadow-[0_0_0_3px_rgba(102,126,234,0.1)]'
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your name"
                                required
                            />
                        </div>
                    )}

                    <div className="flex flex-col gap-2">
                        <label className='font-semibold text-gray-700 text-[0.9rem]'>Email</label>
                        <input
                            className='p-3.5 border-2 border-gray-200 rounded-lg text-base transition-all duration-300 focus:outline-none focus:border-indigo-400 focus:shadow-[0_0_0_3px_rgba(102,126,234,0.1)]'
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className='font-semibold text-gray-700 text-[0.9rem]'>Password</label>
                        <input
                            className='p-3.5 border-2 border-gray-200 rounded-lg text-base transition-all duration-300 focus:outline-none focus:border-indigo-400 focus:shadow-[0_0_0_3px_rgba(102,126,234,0.1)]'
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            minLength={6}
                            required
                        />
                    </div>

                    <button type="submit" className="p-4 bg-linear-to-br from-indigo-400 to-purple-600 text-white rounded-lg text-base font-semibold cursor-pointer transition-all duration-300 mt-2 hover:-translate-y-0.5 hover:shadow-[0_10px_20px_rgba(102,126,234,0.3)] disabled:opacity-60 disabled:cursor-not-allowed" disabled={isLoading}>
                        {isLoading ? 'Please wait...' : isLogin ? 'Login' : 'Register'}
                    </button>
                </form>

                {message && (
                    <div className={`mt-6 p-4 rounded-lg text-center font-medium animate-slideIn ${message.includes('Error') ? 'bg-red-100 text-red-800 border border-red-400' : 'bg-emerald-100 text-emerald-800 border border-emerald-400'}`}>
                        {message}
                    </div>
                )}
            </div>
        </div>
    )
}
