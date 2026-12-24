const express = require('express');
const User = require('../models/User');
const { signToken } = require('../middleware/auth');

const router = express.Router();

router.post('/register', async (req, res, next) => {
  try {
    const { email, password, role = 'user' } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ error: 'Нужны email и password' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Пароль должен быть не короче 6 символов' });
    }
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ error: 'Недопустимая роль' });
    }

    const existing = await User.findByEmail(email);
    if (existing) {
      return res.status(409).json({ error: 'Email уже занят' });
    }

    const user = await User.create({ email, password, role });
    const token = signToken(user);

    res.status(201).json({ user, token });
  } catch (err) {
    next(err);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ error: 'Нужны email и password' });
    }

    const user = await User.findByEmail(email);
    const ok = await User.verifyPassword(user, password);

    if (!user || !ok) {
      return res.status(401).json({ error: 'Неверный email или пароль' });
    }

    const token = signToken(user);
    res.json({
      user: { id: user.id, email: user.email, role: user.role },
      token
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;