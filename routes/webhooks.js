const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const { authenticate } = require('../middleware/auth');

// In-memory webhook store
const webhooks = new Map();

// POST /v1/webhooks
router.post('/', authenticate, (req, res) => {
  const { url, profile_id, platforms } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'Body field "url" is required' });
  }
  if (!profile_id) {
    return res.status(400).json({ error: 'Body field "profile_id" is required' });
  }
  if (!platforms || !Array.isArray(platforms) || platforms.length === 0) {
    return res.status(400).json({ error: 'Body field "platforms" must be a non-empty array' });
  }

  const id = uuidv4();
  const created_at = new Date().toISOString();

  const webhook = { id, status: 'registered', url, profile_id, platforms, created_at };
  webhooks.set(id, webhook);

  return res.status(201).json(webhook);
});

// GET /v1/webhooks (list — bonus convenience endpoint)
router.get('/', authenticate, (req, res) => {
  return res.json({ data: Array.from(webhooks.values()) });
});

module.exports = router;
