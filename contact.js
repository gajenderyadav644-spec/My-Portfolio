const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// POST /api/contact  → save a new message from the portfolio contact form
router.post('/', async (req, res) => {
  try {
    const { name, email, mobile, subject, message } = req.body;

    if (!name || !email || !mobile || !message) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, mobile, and message are all required.',
      });
    }

    const saved = await Message.create({ name, email, mobile, subject, message });

    return res.status(201).json({
      success: true,
      data: saved,
      message: 'Thanks! Your message has been received.',
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const firstError = Object.values(err.errors)[0].message;
      return res.status(400).json({ success: false, error: firstError });
    }
    console.error('Contact form error:', err);
    return res.status(500).json({
      success: false,
      error: 'Something went wrong. Please try again later.',
    });
  }
});

// GET /api/contact  → list saved messages (simple admin/debug view)
router.get('/', async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json({ success: true, count: messages.length, data: messages });
  } catch (err) {
    console.error('Fetch messages error:', err);
    res.status(500).json({ success: false, error: 'Could not fetch messages.' });
  }
});

module.exports = router;
