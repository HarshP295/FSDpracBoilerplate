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
  const baseStyles = 'w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
  const errorStyles = error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'
  
  const InputComponent = type === 'textarea' ? 'textarea' : 'input'
  
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {props.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <InputComponent
        type={type === 'textarea' ? undefined : type}
        className={`${baseStyles} ${errorStyles} ${className}`}
        rows={type === 'textarea' ? 4 : undefined}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}

export default Input
