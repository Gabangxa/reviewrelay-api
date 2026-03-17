const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');

const mockProfiles = [
  {
    profile_id: 'acme-corp',
    name: 'Acme Corp',
    platform: 'trustpilot',
    url: 'https://trustpilot.com/review/acme-corp',
    average_rating: 4.3,
    review_count: 127,
  },
  {
    profile_id: 'acme-corp',
    name: 'Acme Corp',
    platform: 'g2',
    url: 'https://g2.com/products/acme-corp/reviews',
    average_rating: 4.4,
    review_count: 89,
  },
  {
    profile_id: 'acme-corp',
    name: 'Acme Corp',
    platform: 'capterra',
    url: 'https://capterra.com/reviews/acme-corp',
    average_rating: 4.2,
    review_count: 54,
  },
];

// GET /v1/profiles/search
router.get('/search', authenticate, (req, res) => {
  const { q, platform } = req.query;

  if (!q) {
    return res.status(400).json({ error: 'Query param "q" is required' });
  }

  const queryLower = q.toLowerCase();
  let results = mockProfiles.filter(
    (p) =>
      p.profile_id.includes(queryLower) ||
      p.name.toLowerCase().includes(queryLower)
  );

  if (platform) {
    results = results.filter((p) => p.platform === platform.toLowerCase());
  }

  return res.json({ data: results });
});

module.exports = router;
