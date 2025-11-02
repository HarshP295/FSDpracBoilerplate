import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useItems } from '../context/ItemContext'
import { useTheme } from '../context/ThemeContext'
import Button from '../components/Button'
import Card from '../components/Card'
import ThemeToggle from '../components/ThemeToggle'

/**
 * Dashboard Component
 * Shows a list of items (generic data that can represent products, notes, etc.)
 */
const Dashboard = () => {
  const { user, logout } = useAuth()
  const { items, loading, fetchItems, deleteItem } = useItems()
  const { colors } = useTheme()
  const navigate = useNavigate()

  useEffect(() => {
    fetchItems()
  }, [])

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      const result = await deleteItem(id)
      if (!result.success) {
        alert(result.message || 'Failed to delete item')
      }
    }
  }

  return (
    <div className="min-h-screen transition-colors duration-300" style={{ backgroundColor: colors.background }}>
      {/* Header */}
      <header className="shadow-md transition-colors duration-300" style={{ backgroundColor: colors.header }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold mb-1 transition-colors duration-300" style={{ color: colors.primary }}>
                QuickBase
              </h1>
              <p className="text-sm transition-colors duration-300" style={{ color: colors.textSecondary }}>
                Welcome, <span className="font-semibold">{user?.username}</span>
                {user?.role === 'admin' && ' (Admin)'}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              {user?.role === 'admin' && (
                <Link to="/admin" className="text-sm font-medium transition-colors duration-300 hover:underline" style={{ color: colors.primary }}>
                  Admin
                </Link>
              )}
              <Link to="/" className="text-sm font-medium transition-colors duration-300 hover:underline" style={{ color: colors.primary }}>
                Home
              </Link>
              <Button variant="secondary" onClick={logout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold mb-2 transition-colors duration-300" style={{ color: colors.primary }}>
              Your Items
            </h2>
            <p className="transition-colors duration-300" style={{ color: colors.textSecondary }}>
              Manage and organize your content
            </p>
          </div>
          <Button onClick={() => navigate('/items/new')}>
            + Add New Item
          </Button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-20">
            <div 
              className="animate-spin rounded-full h-16 w-16 border-4 mx-auto transition-colors duration-300"
              style={{ 
                borderTopColor: colors.primary,
                borderRightColor: colors.accent,
                borderBottomColor: colors.accent,
                borderLeftColor: colors.accent
              }}
            ></div>
            <p className="mt-6 text-lg transition-colors duration-300" style={{ color: colors.primary }}>
              Loading items...
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && items.length === 0 && (
          <Card>
            <div className="text-center py-16">
              <div className="text-6xl mb-6">📝</div>
              <h3 className="text-2xl font-semibold mb-3 transition-colors duration-300" style={{ color: colors.primary }}>
                No items yet
              </h3>
              <p className="mb-6 max-w-md mx-auto transition-colors duration-300" style={{ color: colors.textSecondary }}>
                Get started by creating your first item. Organize everything in one place.
              </p>
              <Button onClick={() => navigate('/items/new')}>
                Create Your First Item
              </Button>
            </div>
          </Card>
        )}

        {/* Items Grid */}
        {!loading && items.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <Card key={item._id} className="hover:shadow-xl transition-all duration-300">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold truncate flex-1 transition-colors duration-300" style={{ color: colors.primary }}>
                    {item.title}
                  </h3>
                  {item.status && (
                    <span
                      className="ml-2 px-3 py-1 text-xs font-medium rounded-full transition-colors duration-300"
                      style={{ 
                        backgroundColor: item.status === 'active' ? colors.accent : colors.header,
                        color: colors.primary
                      }}
                    >
                      {item.status}
                    </span>
                  )}
                </div>
                
                {item.description && (
                  <p className="text-sm mb-5 line-clamp-3 min-h-[60px] transition-colors duration-300" style={{ color: colors.text }}>
                    {item.description}
                  </p>
                )}

                <div 
                  className="flex justify-between items-center text-xs mb-5 pb-4 border-b transition-colors duration-300"
                  style={{ borderColor: colors.header, color: colors.textSecondary }}
                >
                  <span className="font-medium">
                    {new Date(item.createdAt).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </span>
                  {item.userId && typeof item.userId === 'object' && (
                    <span className="font-medium">By: {item.userId.username}</span>
                  )}
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    className="flex-1 text-sm py-2.5 font-semibold"
                    onClick={() => navigate(`/items/${item._id}/edit`)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    className="flex-1 text-sm py-2.5 font-semibold"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default Dashboard
