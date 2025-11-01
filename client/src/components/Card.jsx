/**
 * Reusable Card Component
 * Container component with shadow and rounded corners
 */
const Card = ({ children, className = '', onClick }) => {
  const baseStyles = 'bg-white rounded-lg shadow-md p-6'
  const clickableStyles = onClick ? 'cursor-pointer hover:shadow-lg transition-shadow' : ''
  
  return (
    <div 
      className={`${baseStyles} ${clickableStyles} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

export default Card
