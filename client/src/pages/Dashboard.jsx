import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useItems } from '../context/ItemContext'
import Button from '../components/Button'
import Card from '../components/Card'

/**
 * Dashboard Component
 * Shows a list of items (generic data that can represent products, notes, etc.)
 */
const Dashboard = () => {
  const { user, logout } = useAuth()
  const { items, loading, fetchItems, deleteItem } = useItems()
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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">QuickBase</h1>
              <p className="text-sm text-gray-600">
                Welcome, {user?.username} {user?.role === 'admin' && '(Admin)'}
              </p>
            </div>
            <Button variant="secondary" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">Items</h2>
          <Button onClick={() => navigate('/items/new')}>
            + Add New Item
          </Button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading items...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && items.length === 0 && (
          <Card>
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">No items found.</p>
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
              <Card key={item._id}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 truncate flex-1">
                    {item.title}
                  </h3>
                  {item.status && (
                    <span
                      className={`ml-2 px-2 py-1 text-xs rounded-full ${
                        item.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {item.status}
                    </span>
                  )}
                </div>
                
                {item.description && (
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {item.description}
                  </p>
                )}

                <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
                  <span>Created: {new Date(item.createdAt).toLocaleDateString()}</span>
                  {item.userId && typeof item.userId === 'object' && (
                    <span>By: {item.userId.username}</span>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    className="flex-1 text-sm py-1.5"
                    onClick={() => navigate(`/items/${item._id}/edit`)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    className="flex-1 text-sm py-1.5"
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
