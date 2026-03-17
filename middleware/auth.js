const API_KEYS = {
  'demo-key-123': { plan: 'free', rateLimit: 60 },
  'indie-key-456': { plan: 'indie', rateLimit: 300 },
  'studio-key-789': { plan: 'studio', rateLimit: 1000 },
};

function authenticate(req, res, next) {
  const apiKey = req.headers['x-api-key'];

  if (!apiKey || !API_KEYS[apiKey]) {
    return res.status(401).json({ error: 'Missing or invalid API key' });
  }

  req.keyInfo = API_KEYS[apiKey];
  next();
}

module.exports = { authenticate };
