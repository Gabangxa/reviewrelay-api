const express = require('express');
const router = express.Router();

// GET /v1/platforms — no auth required
router.get('/', (req, res) => {
  return res.json({
    data: [
      {
        slug: 'trustpilot',
        name: 'Trustpilot',
        status: 'active',
        review_count_estimate: '250M+',
      },
      {
        slug: 'g2',
        name: 'G2',
        status: 'active',
        review_count_estimate: '80M+',
      },
      {
        slug: 'capterra',
        name: 'Capterra',
        status: 'active',
        review_count_estimate: '2M+',
      },
    ],
  });
});

module.exports = router;
