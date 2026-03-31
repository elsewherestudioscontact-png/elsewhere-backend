const express = require('express');
const router = express.Router();
const { addReview, getProductReviews } = require('../controllers/reviewController');
const auth = require('../middleware/auth');

router.post('/', auth, addReview);
router.get('/:id', getProductReviews);

module.exports = router;
