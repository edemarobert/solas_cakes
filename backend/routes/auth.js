const express = require('express');
const router = express.Router();

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }
  
  // Mock authentication
  res.json({
    token: 'mock_token_' + Math.random(),
    user: { id: 1, email, name: 'Customer' }
  });
});

// Register
router.post('/register', (req, res) => {
  const { email, password, name } = req.body;
  
  if (!email || !password || !name) {
    return res.status(400).json({ error: 'All fields required' });
  }
  
  res.json({
    token: 'mock_token_' + Math.random(),
    user: { id: 1, email, name }
  });
});

module.exports = router;
