import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useTheme } from '../context/ThemeContext'
import Button from '../components/Button'
import ThemeToggle from '../components/ThemeToggle'

/**
 * HomePage Component
 * Generic, attractive landing page that can be easily customized
 */
const HomePage = () => {
  const { isAuthenticated } = useAuth()
  const { colors } = useTheme()

  return (
    <div className="min-h-screen transition-colors duration-300" style={{ backgroundColor: colors.background }}>
      {/* Navigation */}
      <nav className="w-full py-4 px-6 transition-colors duration-300" style={{ backgroundColor: colors.header }}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold transition-colors duration-300" style={{ color: colors.primary }}>
            QuickBase
          </h1>
          <div className="flex gap-4 items-center">
            <ThemeToggle />
            {isAuthenticated ? (
              <Link to="/dashboard">
                <Button variant="primary">Go to Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="secondary">Sign In</Button>
                </Link>
                <Link to="/signup">
                  <Button variant="primary">Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 transition-colors duration-300" style={{ color: colors.primary }}>
            Welcome to QuickBase
          </h2>
          <p className="text-xl md:text-2xl mb-8 transition-colors duration-300" style={{ color: colors.textSecondary }}>
            Your flexible platform for managing anything you need.
            Easily customizable to fit your specific requirements.
          </p>
          {!isAuthenticated && (
            <div className="flex gap-4 justify-center">
              <Link to="/signup">
                <Button variant="primary" className="px-8 py-3 text-lg">
                  Get Started Free
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary" className="px-8 py-3 text-lg">
                  Sign In
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold text-center mb-12 transition-colors duration-300" style={{ color: colors.primary }}>
          Why Choose QuickBase?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div 
            className="p-8 rounded-lg transition-colors duration-300"
            style={{ backgroundColor: colors.card }}
          >
            <div className="text-4xl mb-4">🚀</div>
            <h4 className="text-xl font-semibold mb-3 transition-colors duration-300" style={{ color: colors.primary }}>
              Fast & Easy
            </h4>
            <p className="transition-colors duration-300" style={{ color: colors.text }}>
              Get started in minutes with our intuitive interface designed for simplicity.
            </p>
          </div>

          <div 
            className="p-8 rounded-lg transition-colors duration-300"
            style={{ backgroundColor: colors.card }}
          >
            <div className="text-4xl mb-4">🎨</div>
            <h4 className="text-xl font-semibold mb-3 transition-colors duration-300" style={{ color: colors.primary }}>
              Highly Customizable
            </h4>
            <p className="transition-colors duration-300" style={{ color: colors.text }}>
              Easily adapt and modify this platform to match your specific needs and branding.
            </p>
          </div>

          <div 
            className="p-8 rounded-lg transition-colors duration-300"
            style={{ backgroundColor: colors.card }}
          >
            <div className="text-4xl mb-4">🔒</div>
            <h4 className="text-xl font-semibold mb-3 transition-colors duration-300" style={{ color: colors.primary }}>
              Secure & Reliable
            </h4>
            <p className="transition-colors duration-300" style={{ color: colors.text }}>
              Your data is protected with modern security practices and reliable infrastructure.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section 
          className="max-w-7xl mx-auto px-6 py-16 text-center rounded-lg my-16 transition-colors duration-300"
          style={{ backgroundColor: colors.accent }}
        >
          <h3 className="text-3xl font-bold mb-4 transition-colors duration-300" style={{ color: colors.primary }}>
            Ready to Get Started?
          </h3>
          <p className="text-lg mb-8 transition-colors duration-300" style={{ color: colors.textSecondary }}>
            Join us today and experience the flexibility you need.
          </p>
          <Link to="/signup">
            <Button variant="primary" className="px-8 py-3 text-lg">
              Create Your Account
            </Button>
          </Link>
        </section>
      )}

      {/* Footer */}
      <footer 
        className="w-full py-8 px-6 mt-20 transition-colors duration-300"
        style={{ backgroundColor: colors.header }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <p className="transition-colors duration-300" style={{ color: colors.textSecondary }}>
            © {new Date().getFullYear()} QuickBase. Built with flexibility in mind.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default HomePage

