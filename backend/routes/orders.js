const express = require('express');
const router = express.Router();

// Get all orders
router.get('/', (req, res) => {
  res.json({ orders: [] });
});

// Create order
router.post('/', (req, res) => {
  const { items, customerInfo, total } = req.body;
  
  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }
  
  const orderId = Math.floor(Math.random() * 100000);
  
  res.json({
    orderId,
    status: 'pending',
    items,
    customerInfo,
    total,
    createdAt: new Date().toISOString()
  });
});

// Get order by ID
router.get('/:orderId', (req, res) => {
  res.json({ 
    orderId: req.params.orderId,
    status: 'processing',
    items: [],
    total: 0
  });
});

module.exports = router;
