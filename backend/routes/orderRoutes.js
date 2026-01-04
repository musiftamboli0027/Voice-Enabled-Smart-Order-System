const express = require('express');
const { createOrder, getOrders } = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
    .post(protect, createOrder)
    .get(protect, authorize('Admin'), getOrders);

module.exports = router;
