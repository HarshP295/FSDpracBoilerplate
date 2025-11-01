import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useItems } from '../context/ItemContext'
import { useTheme } from '../context/ThemeContext'
import Button from '../components/Button'
import Input from '../components/Input'
import Card from '../components/Card'
import ThemeToggle from '../components/ThemeToggle'

/**
 * AddEditItem Component
 * Form to create or update an item
 */
const AddEditItem = () => {
  const { id } = useParams()
  const isEditMode = !!id
  const navigate = useNavigate()
  const { colors } = useTheme()
  
  const { items, createItem, updateItem } = useItems()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('active')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Load item data in edit mode
  useEffect(() => {
    if (isEditMode) {
      const item = items.find(item => item._id === id)
      if (item) {
        setTitle(item.title || '')
        setDescription(item.description || '')
        setStatus(item.status || 'active')
      }
    }
  }, [id, isEditMode, items])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!title.trim()) {
      setError('Title is required')
      return
    }

    setIsLoading(true)

    const itemData = {
      title: title.trim(),
      description: description.trim(),
      status
    }

    const result = isEditMode
      ? await updateItem(id, itemData)
      : await createItem(itemData)

    if (result.success) {
      navigate('/dashboard')
    } else {
      setError(result.message || `Failed to ${isEditMode ? 'update' : 'create'} item`)
      setIsLoading(false)
    }
  }

  return (
    <div 
      className="min-h-screen py-8 transition-colors duration-300"
      style={{ backgroundColor: colors.background }}
    >
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute top-0 right-0 mb-4">
          <ThemeToggle />
        </div>
        <Card>
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 transition-colors duration-300" style={{ color: colors.primary }}>
              {isEditMode ? 'Edit Item' : 'Create New Item'}
            </h1>
            <p className="text-sm transition-colors duration-300" style={{ color: colors.textSecondary }}>
              {isEditMode
                ? 'Update the item details below'
                : 'Fill in the form to create a new item'}
            </p>
          </div>

          {error && (
            <div 
              className="mb-4 p-4 rounded-lg border-2 font-medium"
              style={{ 
                backgroundColor: '#FED7D7',
                borderColor: '#FC8181',
                color: '#C53030'
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <Input
              label="Title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Enter item title"
              maxLength={200}
            />

            <Input
              label="Description"
              type="textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter item description (optional)"
              maxLength={1000}
            />

            <div className="mb-6">
              <label 
                className="block text-sm font-medium mb-2 transition-colors duration-300"
                style={{ color: colors.primary }}
              >
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-lg focus:outline-none focus:ring-2 transition-all"
                style={{ 
                  backgroundColor: colors.card,
                  border: '2px solid #E8DFCA',
                  color: colors.text
                }}
                onFocus={(e) => e.target.style.borderColor = colors.primary}
                onBlur={(e) => e.target.style.borderColor = colors.header}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            <div className="flex gap-4">
              <Button
                type="button"
                variant="secondary"
                className="flex-1"
                onClick={() => navigate('/dashboard')}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                fullWidth
                isLoading={isLoading}
                className="flex-1"
              >
                {isEditMode ? 'Update Item' : 'Create Item'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}

export default AddEditItem
