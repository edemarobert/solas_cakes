const express = require('express');
const router = express.Router();

// Get cart
router.get('/', (req, res) => {
  res.json({ items: [], total: 0 });
});

// Add to cart
router.post('/add', (req, res) => {
  const { productId, quantity } = req.body;
  
  if (!productId || !quantity) {
    return res.status(400).json({ error: 'Product ID and quantity required' });
  }
  
  res.json({ message: 'Item added to cart', productId, quantity });
});

// Remove from cart
router.delete('/:productId', (req, res) => {
  res.json({ message: 'Item removed from cart' });
});

// Update cart item
router.put('/:productId', (req, res) => {
  const { quantity } = req.body;
  res.json({ message: 'Cart updated', productId: req.params.productId, quantity });
});

module.exports = router;
