# ReviewRelay API

Unified software review aggregation API. Pull reviews from G2, Trustpilot, and Capterra in a single authenticated REST call.

## What it is

ReviewRelay normalizes reviews across the major B2B software review platforms into a consistent schema. Embed live reviews on landing pages, trigger webhooks when new reviews appear, or power a reputation dashboard — all from one API.

## Run locally

```bash
npm install
node server.js
# → ReviewRelay API running on port 3000
```

## Demo API key

```
demo-key-123   (Free plan — 60 req/min)
indie-key-456  (Indie plan — 300 req/min)
studio-key-789 (Studio plan — 1000 req/min)
```

## Endpoints

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/v1/reviews` | Yes | Fetch reviews (single platform) |
| GET | `/v1/reviews/aggregate` | Yes | Aggregate across platforms |
| GET | `/v1/profiles/search` | Yes | Search company profiles |
| POST | `/v1/webhooks` | Yes | Register a webhook |
| GET | `/v1/webhooks` | Yes | List webhooks |
| GET | `/v1/platforms` | No | List supported platforms |
| GET | `/health` | No | Health check |

## Quick start

```bash
# Fetch Trustpilot reviews
curl "http://localhost:3000/v1/reviews?platform=trustpilot&profile_id=acme-corp&limit=5" \
  -H "x-api-key: demo-key-123"

# Aggregate across G2 + Trustpilot
curl "http://localhost:3000/v1/reviews/aggregate?platforms=trustpilot,g2&profile_id=acme-corp" \
  -H "x-api-key: demo-key-123"

# List platforms (no auth)
curl "http://localhost:3000/v1/platforms"
```

## OpenAPI spec

Available at `/openapi.json`. Import into Postman, Insomnia, or use with `openapi-generator-cli`.

## Import to Replit

1. Push this repo to GitHub as `Gabangxa/reviewrelay-api`
2. Go to [https://replit.com/new/github/Gabangxa/reviewrelay-api](https://replit.com/new/github/Gabangxa/reviewrelay-api)
3. Click **Run** — no configuration needed
4. The server binds to `0.0.0.0:${PORT}` automatically
