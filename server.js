const express = require('express');
const path = require('path');

const reviewsRouter = require('./routes/reviews');
const profilesRouter = require('./routes/profiles');
const webhooksRouter = require('./routes/webhooks');
const platformsRouter = require('./routes/platforms');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/v1/reviews', reviewsRouter);
app.use('/v1/profiles', profilesRouter);
app.use('/v1/webhooks', webhooksRouter);
app.use('/v1/platforms', platformsRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', version: '1.0.0' });
});

// Docs page
app.get('/docs', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'docs.html'));
});

// Landing page (fallback — static middleware handles /index.html)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`ReviewRelay API running on port ${PORT}`);
});
