const express = require('express');
const StockEntry = require('../models/StockEntry');
const Product = require('../models/Product');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

router.use(authenticateToken);

// POST /api/stock/in
router.post('/in', async (req, res) => {
  try {
    const { product_id, quantity, comment } = req.body;

    if (!product_id || !quantity || quantity <= 0) {
      return res.status(400).json({ error: 'Valid product_id and quantity required' });
    }

    const entry = await StockEntry.create({
      product_id,
      quantity: parseInt(quantity),
      type: 'in',
      comment: comment || ''
    });

    res.status(201).json(entry);
  } catch (error) {
    console.error('Stock in error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/stock/out
router.post('/out', async (req, res) => {
  try {
    const { product_id, quantity, comment } = req.body;

    if (!product_id || !quantity || quantity <= 0) {
      return res.status(400).json({ error: 'Valid product_id and quantity required' });
    }

    // Check if product has enough stock
    const product = await Product.getById(product_id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    if (product.stock < quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }

    const entry = await StockEntry.create({
      product_id,
      quantity: parseInt(quantity),
      type: 'out',
      comment: comment || ''
    });

    res.status(201).json(entry);
  } catch (error) {
    console.error('Stock out error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/stock/alerts
router.get('/alerts', async (req, res) => {
  try {
    const lowStockProducts = await Product.getLowStock();
    res.json(lowStockProducts);
  } catch (error) {
    console.error('Get alerts error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/stock/entries
router.get('/entries', async (req, res) => {
  try {
    const entries = await StockEntry.getAll();
    res.json(entries);
  } catch (error) {
    console.error('Get entries error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
