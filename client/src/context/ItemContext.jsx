import { createContext, useContext, useState, useEffect } from 'react'
import api from '../utils/api'
import { useAuth } from './AuthContext'

const ItemContext = createContext(null)

/**
 * ItemProvider Component
 * Manages global item state using Context API
 */
export const ItemProvider = ({ children }) => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const { isAuthenticated } = useAuth()

  // Fetch items when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchItems()
    }
  }, [isAuthenticated])

  /**
   * Fetch all items from API
   */
  const fetchItems = async () => {
    setLoading(true)
    try {
      const response = await api.get('/items')
      setItems(response.data.items || [])
    } catch (error) {
      console.error('Error fetching items:', error)
      setItems([])
    } finally {
      setLoading(false)
    }
  }

  /**
   * Create new item
   */
  const createItem = async (itemData) => {
    try {
      const response = await api.post('/items', itemData)
      const newItem = response.data.item
      setItems([newItem, ...items])
      return { success: true, item: newItem }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to create item'
      }
    }
  }

  /**
   * Update existing item
   */
  const updateItem = async (id, itemData) => {
    try {
      const response = await api.put(`/items/${id}`, itemData)
      const updatedItem = response.data.item
      setItems(items.map(item => (item._id === id ? updatedItem : item)))
      return { success: true, item: updatedItem }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update item'
      }
    }
  }

  /**
   * Delete item
   */
  const deleteItem = async (id) => {
    try {
      await api.delete(`/items/${id}`)
      setItems(items.filter(item => item._id !== id))
      return { success: true }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to delete item'
      }
    }
  }

  const value = {
    items,
    loading,
    fetchItems,
    createItem,
    updateItem,
    deleteItem
  }

  return <ItemContext.Provider value={value}>{children}</ItemContext.Provider>
}

/**
 * Custom hook to access item context
 */
export const useItems = () => {
  const context = useContext(ItemContext)
  if (!context) {
    throw new Error('useItems must be used within ItemProvider')
  }
  return context
}
