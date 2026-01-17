const pool = require('../config/database');

class Product {
  static async getAll() {
    const result = await pool.query(
      'SELECT * FROM products ORDER BY name ASC'
    );
    return result.rows;
  }

  static async getById(id) {
    const result = await pool.query(
      'SELECT * FROM products WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  static async create(data) {
    const { name, category, price, stock, min_limit } = data;
    const result = await pool.query(
      `INSERT INTO products (name, category, price, stock, min_limit) 
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [name, category, price, stock, min_limit]
    );
    return result.rows[0];
  }

  static async update(id, data) {
    const { name, category, price, stock, min_limit } = data;
    const result = await pool.query(
      `UPDATE products 
       SET name = $1, category = $2, price = $3, stock = $4, min_limit = $5 
       WHERE id = $6 RETURNING *`,
      [name, category, price, stock, min_limit, id]
    );
    return result.rows[0];
  }

  static async delete(id) {
    await pool.query('DELETE FROM products WHERE id = $1', [id]);
    return true;
  }

  static async getLowStock() {
    const result = await pool.query(
      `SELECT * FROM products WHERE stock <= min_limit ORDER BY stock ASC`
    );
    return result.rows;
  }
}

module.exports = Product;
