const express = require('express');
const router = express.Router();
const { getDashboard, getAllOrders, deleteProduct } = require('../controllers/adminController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

router.get('/dashboard', auth, admin, getDashboard);
router.get('/orders', auth, admin, getAllOrders);
router.delete('/products/:id', auth, admin, deleteProduct);

module.exports = router;
