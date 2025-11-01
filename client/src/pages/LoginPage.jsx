import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useTheme } from '../context/ThemeContext'
import Button from '../components/Button'
import Input from '../components/Input'
import Card from '../components/Card'
import ThemeToggle from '../components/ThemeToggle'

/**
 * LoginPage Component
 * User login form with email and password
 */
const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  
  const { login } = useAuth()
  const { colors } = useTheme()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    const result = await login(email, password)
    
    if (result.success) {
      navigate('/dashboard')
    } else {
      setError(result.message)
    }
    
    setIsLoading(false)
  }

  return (
    <div 
      className="min-h-screen flex items-center justify-center px-4 py-12 transition-colors duration-300"
      style={{ backgroundColor: colors.background }}
    >
      <div className="w-full max-w-md relative">
        <div className="absolute top-0 right-0">
          <ThemeToggle />
        </div>
        <Card>
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-3 transition-colors duration-300" style={{ color: colors.primary }}>
              QuickBase
            </h1>
            <p className="transition-colors duration-300" style={{ color: colors.textSecondary }}>Sign in to your account</p>
          </div>

          {error && (
            <div 
              className="mb-4 p-4 rounded-lg border-2 font-medium"
              style={{ 
                backgroundColor: '#FED7D7',
                borderColor: '#FC8181',
                color: '#C53030'
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />

            <Button
              type="submit"
              fullWidth
              isLoading={isLoading}
              className="mb-4"
            >
              Sign In
            </Button>
          </form>

          <p className="text-center text-sm transition-colors duration-300" style={{ color: colors.textSecondary }}>
            Don't have an account?{' '}
            <Link 
              to="/signup" 
              className="font-semibold hover:underline transition-colors duration-300"
              style={{ color: colors.primary }}
            >
              Sign up
            </Link>
          </p>
          <div className="mt-4 text-center">
            <Link 
              to="/" 
              className="text-sm hover:underline transition-colors duration-300"
              style={{ color: colors.primary }}
            >
              ← Back to Home
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default LoginPage
