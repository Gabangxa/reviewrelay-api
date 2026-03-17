const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const mockReviews = require('../data/mock-reviews');

// GET /v1/reviews
router.get('/', authenticate, (req, res) => {
  const { platform, profile_id, limit = 10 } = req.query;

  if (!platform) {
    return res.status(400).json({ error: 'Query param "platform" is required' });
  }
  if (!profile_id) {
    return res.status(400).json({ error: 'Query param "profile_id" is required' });
  }

  const platformData = mockReviews[platform.toLowerCase()];
  if (!platformData) {
    return res.status(400).json({ error: `Platform "${platform}" is not supported. Use: trustpilot, g2, capterra` });
  }

  const filtered = platformData.filter((r) => r.profile_id === profile_id);
  const sliced = filtered.slice(0, parseInt(limit, 10));

  return res.json({
    data: sliced,
    total_count: sliced.length,
    profile_id,
    platforms: [platform],
  });
});

// GET /v1/reviews/aggregate
router.get('/aggregate', authenticate, (req, res) => {
  const { platforms, profile_id, limit = 10 } = req.query;

  if (!platforms) {
    return res.status(400).json({ error: 'Query param "platforms" (csv) is required' });
  }
  if (!profile_id) {
    return res.status(400).json({ error: 'Query param "profile_id" is required' });
  }

  const platformList = platforms.split(',').map((p) => p.trim().toLowerCase());
  const parsedLimit = parseInt(limit, 10);

  const combined = [];
  const byPlatform = {};

  for (const platform of platformList) {
    const platformData = mockReviews[platform];
    if (!platformData) continue;

    const filtered = platformData.filter((r) => r.profile_id === profile_id);
    byPlatform[platform] = filtered.length;
    combined.push(...filtered);
  }

  const sliced = combined.slice(0, parsedLimit);

  return res.json({
    data: sliced,
    total_count: sliced.length,
    profile_id,
    platforms: platformList,
    by_platform: byPlatform,
  });
});

module.exports = router;
