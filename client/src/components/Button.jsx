import { useTheme } from '../context/ThemeContext'

/**
 * Reusable Button Component
 * @param {string} variant - 'primary' | 'secondary' | 'danger'
 * @param {boolean} fullWidth - Make button full width
 * @param {boolean} isLoading - Show loading state
 */
const Button = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  isLoading = false,
  className = '',
  ...props 
}) => {
  const { colors } = useTheme()
  const baseStyles = 'px-4 py-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
  
  const getVariantStyle = () => {
    switch(variant) {
      case 'primary':
        return { backgroundColor: colors.primary, color: 'white' }
      case 'secondary':
        return { backgroundColor: colors.accent, color: colors.text }
      case 'danger':
        return { backgroundColor: '#DC2626', color: 'white' }
      default:
        return { backgroundColor: colors.primary, color: 'white' }
    }
  }
  
  const widthStyle = fullWidth ? 'w-full' : ''
  
  return (
    <button
      className={`${baseStyles} ${widthStyle} ${className} hover:opacity-90 active:opacity-80`}
      style={getVariantStyle()}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center justify-center">
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Loading...
        </span>
      ) : (
        children
      )}
    </button>
  )
}

export default Button
