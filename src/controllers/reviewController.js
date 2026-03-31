const pool = require('../db');

const addReview = async (req, res) => {
  const { product_id, rating, comment } = req.body;
  const user_id = req.user.id;
  try {
    const result = await pool.query(
      'INSERT INTO reviews (user_id, product_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *',
      [user_id, product_id, rating, comment]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getProductReviews = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT reviews.*, users.name FROM reviews JOIN users ON reviews.user_id = users.id WHERE product_id = $1',
      [req.params.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addReview, getProductReviews };
