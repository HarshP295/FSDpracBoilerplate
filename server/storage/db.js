const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

// Storage directory
const STORAGE_DIR = path.join(__dirname, '../data');
const USERS_FILE = path.join(STORAGE_DIR, 'users.json');
const ITEMS_FILE = path.join(STORAGE_DIR, 'items.json');

// Ensure storage directory exists
if (!fs.existsSync(STORAGE_DIR)) {
  fs.mkdirSync(STORAGE_DIR, { recursive: true });
}

// Initialize storage files if they don't exist
if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2));
}

if (!fs.existsSync(ITEMS_FILE)) {
  fs.writeFileSync(ITEMS_FILE, JSON.stringify([], null, 2));
}

// Helper functions to read/write JSON files
const readUsers = () => {
  try {
    const data = fs.readFileSync(USERS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const writeUsers = (users) => {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
};

const readItems = () => {
  try {
    const data = fs.readFileSync(ITEMS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const writeItems = (items) => {
  fs.writeFileSync(ITEMS_FILE, JSON.stringify(items, null, 2));
};

// Generate unique ID
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// User storage operations
const UserStorage = {
  // Find user by email or username
  findOne: async (query) => {
    const users = readUsers();
    
    if (query.$or) {
      // Handle $or query (for email or username)
      const conditions = query.$or;
      return users.find(user => 
        conditions.some(condition => {
          if (condition.email) return user.email === condition.email;
          if (condition.username) return user.username === condition.username;
          return false;
        })
      ) || null;
    }
    
    // Handle simple queries
    const key = Object.keys(query)[0];
    return users.find(user => user[key] === query[key]) || null;
  },

  // Find user by ID
  findById: async (id) => {
    const users = readUsers();
    return users.find(user => user.id === id) || null;
  },

  // Create new user
  create: async (userData) => {
    const users = readUsers();
    
    // Validate required fields
    if (!userData.username || !userData.email || !userData.password) {
      throw new Error('Username, email, and password are required');
    }

    // Check if user already exists
    const existingUser = users.find(
      u => u.email === userData.email.toLowerCase() || u.username === userData.username
    );
    
    if (existingUser) {
      throw new Error('User already exists with this email or username');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    // Create user object
    const newUser = {
      id: generateId(),
      username: userData.username.trim(),
      email: userData.email.trim().toLowerCase(),
      password: hashedPassword,
      role: userData.role || 'user',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    users.push(newUser);
    writeUsers(users);
    
    return newUser;
  },

  // Compare password
  comparePassword: async (user, candidatePassword) => {
    return await bcrypt.compare(candidatePassword, user.password);
  }
};

// Item storage operations
const ItemStorage = {
  // Find all items with optional query
  find: (query = {}) => {
    let items = readItems();
    const users = readUsers();

    // Apply query filters
    if (query.userId) {
      items = items.filter(item => item.userId === query.userId);
    }

    // Populate userId with user data
    items = items.map(item => {
      const user = users.find(u => u.id === item.userId);
      return {
        ...item,
        userId: user ? {
          _id: user.id,
          id: user.id,
          username: user.username,
          email: user.email
        } : item.userId
      };
    });

    // Sort by createdAt descending
    items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return items;
  },

  // Find item by ID
  findById: (id) => {
    const items = readItems();
    const users = readUsers();
    
    const item = items.find(item => item.id === id);
    if (!item) return null;

    // Populate userId
    const user = users.find(u => u.id === item.userId);
    return {
      ...item,
      userId: user ? {
        _id: user.id,
        id: user.id,
        username: user.username,
        email: user.email
      } : item.userId
    };
  },

  // Create new item
  create: async (itemData) => {
    const items = readItems();
    const users = readUsers();

    // Validate required fields
    if (!itemData.title || !itemData.userId) {
      throw new Error('Title and userId are required');
    }

    // Validate title length
    if (itemData.title.length > 200) {
      throw new Error('Title cannot exceed 200 characters');
    }

    // Validate description length
    if (itemData.description && itemData.description.length > 1000) {
      throw new Error('Description cannot exceed 1000 characters');
    }

    // Create item object
    const newItem = {
      id: generateId(),
      title: itemData.title.trim(),
      description: (itemData.description || '').trim(),
      userId: itemData.userId,
      status: itemData.status || 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    items.push(newItem);
    writeItems(items);

    // Populate userId
    const user = users.find(u => u.id === newItem.userId);
    return {
      ...newItem,
      userId: user ? {
        _id: user.id,
        id: user.id,
        username: user.username,
        email: user.email
      } : newItem.userId
    };
  },

  // Update item
  update: async (id, updateData) => {
    const items = readItems();
    const users = readUsers();
    
    const itemIndex = items.findIndex(item => item.id === id);
    if (itemIndex === -1) {
      return null;
    }

    // Update fields
    const item = items[itemIndex];
    if (updateData.title !== undefined) {
      if (updateData.title.length > 200) {
        throw new Error('Title cannot exceed 200 characters');
      }
      item.title = updateData.title.trim();
    }
    if (updateData.description !== undefined) {
      if (updateData.description.length > 1000) {
        throw new Error('Description cannot exceed 1000 characters');
      }
      item.description = updateData.description.trim();
    }
    if (updateData.status !== undefined) {
      if (!['active', 'inactive'].includes(updateData.status)) {
        throw new Error('Status must be active or inactive');
      }
      item.status = updateData.status;
    }
    
    item.updatedAt = new Date().toISOString();
    items[itemIndex] = item;
    writeItems(items);

    // Populate userId
    const user = users.find(u => u.id === item.userId);
    return {
      ...item,
      userId: user ? {
        _id: user.id,
        id: user.id,
        username: user.username,
        email: user.email
      } : item.userId
    };
  },

  // Delete item
  delete: (id) => {
    const items = readItems();
    const itemIndex = items.findIndex(item => item.id === id);
    
    if (itemIndex === -1) {
      return false;
    }

    items.splice(itemIndex, 1);
    writeItems(items);
    return true;
  }
};

module.exports = { UserStorage, ItemStorage };

