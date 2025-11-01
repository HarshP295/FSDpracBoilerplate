const express = require('express');
const Item = require('../models/Item');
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
    const query = req.user.role === 'admin' ? {} : { userId: req.user._id };

    const items = await Item.find(query)
      .populate('userId', 'username email')
      .sort({ createdAt: -1 });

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
    const item = await Item.findById(req.params.id).populate('userId', 'username email');

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check access: admin can see all, user can only see their own
    if (req.user.role !== 'admin' && item.userId._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json({ item });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid item ID' });
    }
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
    const item = new Item({
      title,
      description: description || '',
      userId: req.user._id
    });

    await item.save();
    await item.populate('userId', 'username email');

    res.status(201).json({
      message: 'Item created successfully',
      item
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ message: errors.join(', ') });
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

    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check access: admin can update all, user can only update their own
    if (req.user.role !== 'admin' && item.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Update fields
    if (title !== undefined) item.title = title;
    if (description !== undefined) item.description = description;
    if (status !== undefined) item.status = status;

    await item.save();
    await item.populate('userId', 'username email');

    res.json({
      message: 'Item updated successfully',
      item
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid item ID' });
    }
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ message: errors.join(', ') });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/items/:id
// @desc    Delete an item
// @access  Private
router.delete('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check access: admin can delete all, user can only delete their own
    if (req.user.role !== 'admin' && item.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await Item.findByIdAndDelete(req.params.id);

    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid item ID' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
