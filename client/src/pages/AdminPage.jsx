import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useItems } from '../context/ItemContext'
import { useTheme } from '../context/ThemeContext'
import api from '../utils/api'
import Button from '../components/Button'
import Card from '../components/Card'
import ThemeToggle from '../components/ThemeToggle'

/**
 * AdminPage Component
 * Admin dashboard with user management and statistics
 */
const AdminPage = () => {
  const { user, logout } = useAuth()
  const { items, loading: itemsLoading, fetchItems, deleteItem } = useItems()
  const { colors } = useTheme()
  const navigate = useNavigate()
  
  const [users, setUsers] = useState([])
  const [usersLoading, setUsersLoading] = useState(false)
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalItems: 0,
    adminCount: 0,
    userCount: 0
  })

  // Fetch users
  const fetchUsers = async () => {
    setUsersLoading(true)
    try {
      // Try to fetch users - if endpoint doesn't exist, we'll handle the error
      const response = await api.get('/auth/users')
      setUsers(response.data.users || [])
      
      // Calculate stats
      const adminCount = response.data.users?.filter(u => u.role === 'admin').length || 0
      const userCount = response.data.users?.filter(u => u.role === 'user').length || 0
      setStats({
        totalUsers: response.data.users?.length || 0,
        totalItems: items.length,
        adminCount,
        userCount
      })
    } catch (error) {
      // If endpoint doesn't exist, set empty array
      console.log('Users endpoint not available:', error)
      setUsers([])
      setStats({
        totalUsers: 0,
        totalItems: items.length,
        adminCount: 0,
        userCount: 0
      })
    } finally {
      setUsersLoading(false)
    }
  }

  useEffect(() => {
    fetchItems()
    fetchUsers()
  }, [])

  useEffect(() => {
    setStats(prev => ({
      ...prev,
      totalItems: items.length
    }))
  }, [items])

  const handleDeleteItem = async (id) => {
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
                Admin Dashboard
              </h1>
              <p className="text-sm transition-colors duration-300" style={{ color: colors.textSecondary }}>
                Welcome, <span className="font-semibold">{user?.username}</span> (Admin)
              </p>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Link to="/dashboard" className="text-sm font-medium transition-colors duration-300 hover:underline" style={{ color: colors.primary }}>
                Dashboard
              </Link>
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
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2 transition-colors duration-300" style={{ color: colors.primary }}>
                {stats.totalItems}
              </div>
              <div className="text-sm transition-colors duration-300" style={{ color: colors.textSecondary }}>
                Total Items
              </div>
            </div>
          </Card>
          
          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2 transition-colors duration-300" style={{ color: colors.primary }}>
                {stats.totalUsers}
              </div>
              <div className="text-sm transition-colors duration-300" style={{ color: colors.textSecondary }}>
                Total Users
              </div>
            </div>
          </Card>

          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2 transition-colors duration-300" style={{ color: colors.primary }}>
                {stats.adminCount}
              </div>
              <div className="text-sm transition-colors duration-300" style={{ color: colors.textSecondary }}>
                Admins
              </div>
            </div>
          </Card>

          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2 transition-colors duration-300" style={{ color: colors.primary }}>
                {stats.userCount}
              </div>
              <div className="text-sm transition-colors duration-300" style={{ color: colors.textSecondary }}>
                Regular Users
              </div>
            </div>
          </Card>
        </div>

        {/* Users Section */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold transition-colors duration-300" style={{ color: colors.primary }}>
              All Users
            </h2>
            <Button onClick={fetchUsers}>
              Refresh
            </Button>
          </div>

          {usersLoading ? (
            <Card>
              <div className="text-center py-10">
                <div 
                  className="animate-spin rounded-full h-12 w-12 border-4 mx-auto transition-colors duration-300"
                  style={{ 
                    borderTopColor: colors.primary,
                    borderRightColor: colors.accent,
                    borderBottomColor: colors.accent,
                    borderLeftColor: colors.accent
                  }}
                ></div>
                <p className="mt-4 transition-colors duration-300" style={{ color: colors.textSecondary }}>
                  Loading users...
                </p>
              </div>
            </Card>
          ) : users.length === 0 ? (
            <Card>
              <div className="text-center py-10">
                <p className="transition-colors duration-300" style={{ color: colors.textSecondary }}>
                  {stats.totalUsers === 0 
                    ? 'Users API endpoint not available. Add /api/auth/users endpoint on the server to enable user management.'
                    : 'No users found.'
                  }
                </p>
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {users.map((u) => (
                <Card key={u.id || u._id}>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-bold transition-colors duration-300" style={{ color: colors.primary }}>
                        {u.username}
                      </h3>
                      <p className="text-sm transition-colors duration-300" style={{ color: colors.textSecondary }}>
                        {u.email}
                      </p>
                    </div>
                    <span
                      className="px-3 py-1 text-xs font-medium rounded-full transition-colors duration-300"
                      style={{ 
                        backgroundColor: u.role === 'admin' ? colors.primary : colors.accent,
                        color: u.role === 'admin' ? 'white' : colors.text
                      }}
                    >
                      {u.role || 'user'}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* All Items Section */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-2 transition-colors duration-300" style={{ color: colors.primary }}>
                All Items
              </h2>
              <p className="transition-colors duration-300" style={{ color: colors.textSecondary }}>
                Manage all items from all users
              </p>
            </div>
            <Button onClick={() => navigate('/items/new')}>
              + Add New Item
            </Button>
          </div>

          {/* Loading State */}
          {itemsLoading && (
            <Card>
              <div className="text-center py-10">
                <div 
                  className="animate-spin rounded-full h-12 w-12 border-4 mx-auto transition-colors duration-300"
                  style={{ 
                    borderTopColor: colors.primary,
                    borderRightColor: colors.accent,
                    borderBottomColor: colors.accent,
                    borderLeftColor: colors.accent
                  }}
                ></div>
                <p className="mt-4 transition-colors duration-300" style={{ color: colors.textSecondary }}>
                  Loading items...
                </p>
              </div>
            </Card>
          )}

          {/* Empty State */}
          {!itemsLoading && items.length === 0 && (
            <Card>
              <div className="text-center py-16">
                <div className="text-6xl mb-6">📝</div>
                <h3 className="text-2xl font-semibold mb-3 transition-colors duration-300" style={{ color: colors.primary }}>
                  No items yet
                </h3>
                <p className="mb-6 max-w-md mx-auto transition-colors duration-300" style={{ color: colors.textSecondary }}>
                  No items have been created yet.
                </p>
                <Button onClick={() => navigate('/items/new')}>
                  Create First Item
                </Button>
              </div>
            </Card>
          )}

          {/* Items Grid */}
          {!itemsLoading && items.length > 0 && (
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
                      onClick={() => handleDeleteItem(item._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default AdminPage

