const pool = require('../config/database');

class StockEntry {
  static async create(data) {
    const { product_id, quantity, type, comment } = data;
    const result = await pool.query(
      `INSERT INTO stock_entries (product_id, quantity, type, comment, date) 
       VALUES ($1, $2, $3, $4, NOW()) RETURNING *`,
      [product_id, quantity, type, comment]
    );
    
    // Update product stock
    const operator = type === 'in' ? '+' : '-';
    await pool.query(
      `UPDATE products SET stock = stock ${operator} $1 WHERE id = $2`,
      [quantity, product_id]
    );
    
    return result.rows[0];
  }

  static async getAll() {
    const result = await pool.query(
      `SELECT se.*, p.name as product_name, p.category 
       FROM stock_entries se 
       JOIN products p ON se.product_id = p.id 
       ORDER BY se.date DESC`
    );
    return result.rows;
  }

  static async getByProduct(productId) {
    const result = await pool.query(
      `SELECT * FROM stock_entries 
       WHERE product_id = $1 
       ORDER BY date DESC`,
      [productId]
    );
    return result.rows;
  }
}

module.exports = StockEntry;
