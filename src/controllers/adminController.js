const pool = require('../db');

const getDashboard = async (req, res) => {
  try {
    const users = await pool.query('SELECT COUNT(*) FROM users');
    const orders = await pool.query('SELECT COUNT(*) FROM orders');
    const products = await pool.query('SELECT COUNT(*) FROM products');
    const revenue = await pool.query('SELECT SUM(total) FROM orders');
    res.json({
      totalUsers: users.rows[0].count,
      totalOrders: orders.rows[0].count,
      totalProducts: products.rows[0].count,
      totalRevenue: revenue.rows[0].sum || 0
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT orders.*, users.name, users.email FROM orders JOIN users ON orders.user_id = users.id ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    await pool.query('DELETE FROM products WHERE id = $1', [req.params.id]);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getDashboard, getAllOrders, deleteProduct };
