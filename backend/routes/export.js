const express = require('express');
const { stringify } = require('csv-stringify');
const Product = require('../models/Product');
const StockEntry = require('../models/StockEntry');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

router.use(authenticateToken);

// GET /api/export/csv
router.get('/csv', async (req, res) => {
  try {
    const { type = 'products' } = req.query;

    if (type === 'products') {
      const products = await Product.getAll();
      const columns = ['id', 'name', 'category', 'price', 'stock', 'min_limit'];
      
      stringify(products, { header: true, columns }, (err, output) => {
        if (err) {
          return res.status(500).json({ error: 'CSV generation error' });
        }
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename=products.csv');
        res.send(output);
      });
    } else if (type === 'stock') {
      const entries = await StockEntry.getAll();
      const columns = ['id', 'product_name', 'category', 'quantity', 'type', 'date', 'comment'];
      
      stringify(entries, { header: true, columns }, (err, output) => {
        if (err) {
          return res.status(500).json({ error: 'CSV generation error' });
        }
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename=stock_entries.csv');
        res.send(output);
      });
    } else {
      res.status(400).json({ error: 'Invalid export type. Use "products" or "stock"' });
    }
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
