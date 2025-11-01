import { useTheme } from '../context/ThemeContext'

/**
 * Reusable Card Component
 * Container component with shadow and rounded corners
 */
const Card = ({ children, className = '', onClick }) => {
  const { colors } = useTheme()
  const baseStyles = 'rounded-lg shadow-md p-6 transition-colors duration-300'
  const clickableStyles = onClick ? 'cursor-pointer hover:shadow-lg transition-shadow' : ''
  
  return (
    <div 
      className={`${baseStyles} ${clickableStyles} ${className}`}
      style={{ backgroundColor: colors.card }}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

export default Card
