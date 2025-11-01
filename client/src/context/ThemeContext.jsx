import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext(null)

/**
 * ThemeProvider Component
 * Manages dark/light mode state and provides theme colors
 */
export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check localStorage first, then system preference
    const stored = localStorage.getItem('theme')
    if (stored) {
      return stored === 'dark'
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  // Apply theme to document
  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light')
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  // Listen to system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (e) => {
      if (!localStorage.getItem('theme')) {
        setIsDarkMode(e.matches)
      }
    }
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev)
  }

  // Theme color schemes
  const themeColors = {
    light: {
      background: '#F5EFE6',      // Cream
      secondaryBackground: '#E8DFCA',  // Tan
      primary: '#6D94C5',          // Blue
      accent: '#CBDCEB',           // Light Blue
      text: '#333333',
      textSecondary: '#666666',
      card: '#F5EFE6',
      header: '#E8DFCA',
    },
    dark: {
      background: '#1A1A1A',      // Very dark gray
      secondaryBackground: '#2D2D2D',  // Dark gray
      primary: '#7BA3D8',          // Lighter blue for dark mode
      accent: '#4A6FA5',           // Darker blue accent
      text: '#E8DFCA',             // Light cream for text
      textSecondary: '#CBDCEB',    // Light blue for secondary text
      card: '#2D2D2D',             // Dark gray cards
      header: '#252525',           // Slightly lighter header
    }
  }

  const colors = isDarkMode ? themeColors.dark : themeColors.light

  const value = {
    isDarkMode,
    toggleTheme,
    colors,
    theme: isDarkMode ? 'dark' : 'light'
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

/**
 * Custom hook to access theme context
 */
export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}

