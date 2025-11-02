const express = require('express');
const { ItemStorage } = require('../storage/db');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

const router = express.Router();

// All item routes require authentication
router.use(authenticateToken);

// @route   GET /api/items
// @desc    Get all items (user sees own, admin sees all)
// @access  Private
router.get('/', async (req, res) => {
  try {
    // Build query: admin sees all, user sees only their own
    const query = req.user.role === 'admin' ? {} : { userId: req.user.id };

    const items = ItemStorage.find(query);

    res.json({
      items,
      count: items.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/items/:id
// @desc    Get single item by ID
// @access  Private
router.get('/:id', async (req, res) => {
  try {
    const item = ItemStorage.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check access: admin can see all, user can only see their own
    const itemUserId = typeof item.userId === 'object' ? item.userId.id : item.userId;
    if (req.user.role !== 'admin' && itemUserId !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json({ item });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   POST /api/items
// @desc    Create a new item
// @access  Private
router.post('/', async (req, res) => {
  try {
    const { title, description } = req.body;

    // Validation
    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    // Create new item
    const item = await ItemStorage.create({
      title,
      description: description || '',
      userId: req.user.id
    });

    res.status(201).json({
      message: 'Item created successfully',
      item
    });
  } catch (error) {
    // Check if it's a validation error
    if (error.message.includes('required') || error.message.includes('cannot exceed')) {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/items/:id
// @desc    Update an item
// @access  Private
router.put('/:id', async (req, res) => {
  try {
    const { title, description, status } = req.body;

    const existingItem = ItemStorage.findById(req.params.id);

    if (!existingItem) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check access: admin can update all, user can only update their own
    const existingItemUserId = typeof existingItem.userId === 'object' ? existingItem.userId.id : existingItem.userId;
    if (req.user.role !== 'admin' && existingItemUserId !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Update item
    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (status !== undefined) updateData.status = status;

    const item = await ItemStorage.update(req.params.id, updateData);

    res.json({
      message: 'Item updated successfully',
      item
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/items/:id
// @desc    Delete an item
// @access  Private
router.delete('/:id', async (req, res) => {
  try {
    const item = ItemStorage.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check access: admin can delete all, user can only delete their own
    const itemUserId = typeof item.userId === 'object' ? item.userId.id : item.userId;
    if (req.user.role !== 'admin' && itemUserId !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const deleted = ItemStorage.delete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
