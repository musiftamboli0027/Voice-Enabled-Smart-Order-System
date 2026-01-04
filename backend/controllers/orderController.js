const Order = require('../models/Order');
const { generateVoiceAlert } = require('../utils/voiceAlerts');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
exports.createOrder = async (req, res, next) => {
    try {
        const { items, totalPrice, voiceTranscript, deliveryNote, isVoiceOrder } = req.body;

        const order = await Order.create({
            user: req.user.id,
            items,
            totalPrice,
            voiceTranscript,
            deliveryNote,
            isVoiceOrder,
        });

        // Get Socket.io instance
        const io = req.app.get('io');

        // Broadcast to all connected admins
        // We send alerts in all supported languages; the frontend Admin panel 
        // will pick the one matching the admin's preference.
        io.to('admin_room').emit('newOrder', {
            message: `New order from ${req.user.name} `,
            order: order,
            voiceAlerts: {
                en: generateVoiceAlert('en', { name: req.user.name, total: totalPrice }),
                hi: generateVoiceAlert('hi', { name: req.user.name, total: totalPrice }),
                mr: generateVoiceAlert('mr', { name: req.user.name, total: totalPrice }),
            }
        });

        res.status(201).json({
            success: true,
            data: order
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get all orders (Admin only)
// @route   GET /api/orders
// @access  Private/Admin
exports.getOrders = async (req, res, next) => {
    try {
        const orders = await Order.find().populate('user', 'name email').sort('-createdAt');
        res.status(200).json({
            success: true,
            data: orders
        });
    } catch (err) {
        next(err);
    }
};
