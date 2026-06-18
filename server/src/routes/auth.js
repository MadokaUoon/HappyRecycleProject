const express = require('express');
const router = express.Router();

// ダミー認証（後で実装）
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  
  // 仮の実装
  if (username === 'admin' && password === 'password') {
    res.json({
      token: 'dummy-token-123',
      user: { id: 1, username: 'admin', role: 'admin' },
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

router.post('/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

module.exports = router;
