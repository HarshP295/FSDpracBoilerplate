import { useTheme } from '../context/ThemeContext'

/**
 * Reusable Input Component
 * Supports text, email, password, textarea types
 */
const Input = ({ 
  label, 
  type = 'text', 
  error, 
  className = '',
  ...props 
}) => {
  const { colors } = useTheme()
  const baseStyles = 'w-full px-3 py-2 rounded-lg focus:outline-none focus:ring-2 transition-all'
  const errorStyles = error ? 'border-red-500 focus:ring-red-500' : ''
  
  const InputComponent = type === 'textarea' ? 'textarea' : 'input'
  
  const inputStyle = error 
    ? { 
        backgroundColor: colors.card,
        border: '2px solid #FC8181',
        color: colors.text
      }
    : {
        backgroundColor: colors.card,
        border: '2px solid #E8DFCA',
        color: colors.text
      }
  
  const focusStyle = {
    borderColor: error ? '#FC8181' : colors.primary,
    ringColor: error ? '#FC8181' : colors.primary
  }
  
  const defaultBorderColor = error ? '#FC8181' : colors.header
  
  return (
    <div className="mb-4">
      {label && (
        <label 
          className="block text-sm font-medium mb-2 transition-colors duration-300"
          style={{ color: colors.primary }}
        >
          {label}
          {props.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <InputComponent
        type={type === 'textarea' ? undefined : type}
        className={`${baseStyles} ${errorStyles} ${className}`}
        style={inputStyle}
        onFocus={(e) => {
          e.target.style.borderColor = focusStyle.borderColor
        }}
        onBlur={(e) => {
          e.target.style.borderColor = defaultBorderColor
        }}
        rows={type === 'textarea' ? 4 : undefined}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm transition-colors duration-300" style={{ color: '#C53030' }}>{error}</p>
      )}
    </div>
  )
}

export default Input
