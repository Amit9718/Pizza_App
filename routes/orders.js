const express = require('express');
const crypto = require('crypto');
const Order = require('../models/Order');
const Inventory = require('../models/Inventory');
const { auth, adminAuth } = require('../middleware/auth');
const { sendEmail } = require('../services/emailService');

const router = express.Router();

// Initialize Razorpay
let razorpay = null;
try {
  if (process.env.RAZORPAY_KEY_ID && 
      process.env.RAZORPAY_KEY_SECRET && 
      process.env.RAZORPAY_KEY_ID.startsWith('rzp_') && 
      process.env.RAZORPAY_KEY_ID !== 'rzp_test_1234567890' &&
      process.env.RAZORPAY_KEY_SECRET !== 'test_secret_key_1234567890') {
    const Razorpay = require('razorpay');
    razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
    console.log('Razorpay initialized successfully');
  } else {
    console.log('Razorpay not configured - using demo mode for payments');
  }
} catch (error) {
  console.log('Razorpay initialization failed - using demo mode:', error.message);
}

// Create order and Razorpay order
router.post('/create', auth, async (req, res) => {
  try {
    const { items, deliveryAddress, totalAmount } = req.body;
    
    let razorpayOrder = null;
    
    // Create Razorpay order if configured
    if (razorpay) {
      razorpayOrder = await razorpay.orders.create({
        amount: totalAmount * 100, // Amount in paise
        currency: 'INR',
        receipt: `order_${Date.now()}`,
      });
    }

    // Create order in database
    const order = new Order({
      user: req.user.userId,
      items,
      totalAmount,
      deliveryAddress,
      razorpayOrderId: razorpayOrder?.id || `demo_${Date.now()}`,
      estimatedDeliveryTime: new Date(Date.now() + 45 * 60 * 1000) // 45 minutes from now
    });

    await order.save();

    res.status(201).json({
      orderId: order._id,
      razorpayOrderId: razorpayOrder?.id || `demo_${Date.now()}`,
      amount: totalAmount,
      currency: 'INR',
      key: process.env.RAZORPAY_KEY_ID || 'demo_key',
      demoMode: !razorpay
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Server error creating order' });
  }
});

// Verify payment and confirm order
router.post('/verify-payment', auth, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId, demoMode } = req.body;

    // Skip signature verification in demo mode
    if (!demoMode && razorpay) {
      // Verify signature
      const sign = razorpay_order_id + "|" + razorpay_payment_id;
      const expectedSign = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(sign.toString())
        .digest("hex");

      if (razorpay_signature !== expectedSign) {
        return res.status(400).json({ message: 'Invalid payment signature' });
      }
    }

    // Update order
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.paymentStatus = 'completed';
    order.status = 'confirmed';
    order.razorpayPaymentId = razorpay_payment_id || 'demo_payment';
    order.razorpaySignature = razorpay_signature || 'demo_signature';
    
    await order.save();

    // Update inventory
    await Inventory.updateAfterOrder(order.items);

    // Emit socket event to admin
    req.io.emit('new-order', {
      orderId: order._id,
      user: order.user,
      totalAmount: order.totalAmount,
      items: order.items
    });

    // Try to send confirmation email to user (optional)
    try {
      const populatedOrder = await Order.findById(orderId)
        .populate('user', 'name email')
        .populate('items.pizzaBase items.sauce items.cheese items.toppings');

      await sendEmail({
        to: populatedOrder.user.email,
        subject: 'Order Confirmation - Pizza App',
        html: `
          <h2>Order Confirmed!</h2>
          <p>Dear ${populatedOrder.user.name},</p>
          <p>Your order has been confirmed and is being prepared.</p>
          <p><strong>Order ID:</strong> ${order._id}</p>
          <p><strong>Total Amount:</strong> ₹${order.totalAmount}</p>
          <p><strong>Estimated Delivery:</strong> ${order.estimatedDeliveryTime.toLocaleString()}</p>
          <p>You can track your order status in your dashboard.</p>
        `
      });
    } catch (emailError) {
      console.log('Order confirmation email not sent:', emailError.message);
    }

    res.json({ message: 'Payment verified and order confirmed', order });
  } catch (error) {
    console.error('Verify payment error:', error);
    res.status(500).json({ message: 'Server error verifying payment' });
  }
});

// Get user orders
router.get('/my-orders', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.userId })
      .populate('items.pizzaBase items.sauce items.cheese items.toppings')
      .sort({ createdAt: -1 });
    
    res.json(orders);
  } catch (error) {
    console.error('Get user orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single order
router.get('/:id', auth, async (req, res) => {
  try {
    console.log('Fetching order with ID:', req.params.id);
    console.log('User ID:', req.user.userId);
    
    // Validate ObjectId format
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: 'Invalid order ID format' });
    }
    
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('items.pizzaBase items.sauce items.cheese items.toppings');
    
    console.log('Order found:', !!order);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    console.log('Order user ID:', order.user._id.toString());
    console.log('Request user ID:', req.user.userId);
    console.log('User role:', req.user.role);

    // Check if user owns the order or is admin
    const orderUserId = order.user._id.toString();
    const requestUserId = req.user.userId.toString();
    
    if (orderUserId !== requestUserId && req.user.role !== 'admin') {
      console.log('Access denied - User IDs do not match');
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(order);
  } catch (error) {
    console.error('Get order error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid order ID' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Get all orders
router.get('/', adminAuth, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const query = status ? { status } : {};
    
    const orders = await Order.find(query)
      .populate('user', 'name email phone')
      .populate('items.pizzaBase items.sauce items.cheese items.toppings')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Order.countDocuments(query);
    
    res.json({
      orders,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete order (user can delete their own orders if not confirmed yet)
router.delete('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if user owns the order or is admin
    const orderUserId = order.user.toString();
    const requestUserId = req.user.userId.toString();
    
    if (orderUserId !== requestUserId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Users can only delete orders that are pending or confirmed (not being prepared/delivered)
    if (req.user.role !== 'admin' && !['pending', 'confirmed'].includes(order.status)) {
      return res.status(400).json({ 
        message: 'Cannot delete order that is already being prepared or delivered' 
      });
    }

    await Order.findByIdAndDelete(req.params.id);

    // Emit socket event to admin if user deleted their order
    if (req.user.role !== 'admin') {
      req.io.emit('order-cancelled', {
        orderId: order._id,
        user: order.user,
        totalAmount: order.totalAmount
      });
    }

    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    console.error('Delete order error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid order ID' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Update order status
router.put('/:id/status', adminAuth, async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email');
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const oldStatus = order.status;
    order.status = status;
    
    if (status === 'delivered') {
      order.actualDeliveryTime = new Date();
    }
    
    await order.save();

    // Emit socket event to user
    req.io.to(order.user._id.toString()).emit('order-status-update', {
      orderId: order._id,
      status,
      oldStatus
    });

    // Try to send status update email (optional)
    try {
      const statusMessages = {
        confirmed: 'Your order has been confirmed and is being prepared.',
        preparing: 'Your order is now being prepared in our kitchen.',
        ready: 'Your order is ready and will be out for delivery soon.',
        out_for_delivery: 'Your order is out for delivery.',
        delivered: 'Your order has been delivered. Enjoy your meal!'
      };

      await sendEmail({
        to: order.user.email,
        subject: `Order Status Update - Pizza App`,
        html: `
          <h2>Order Status Update</h2>
          <p>Dear ${order.user.name},</p>
          <p>${statusMessages[status]}</p>
          <p><strong>Order ID:</strong> ${order._id}</p>
          <p>You can track your order in your dashboard.</p>
        `
      });
    } catch (emailError) {
      console.log('Order status update email not sent:', emailError.message);
    }

    res.json({ message: 'Order status updated successfully', order });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;