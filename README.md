# ReviewRelay API

A unified REST API that aggregates customer reviews from multiple B2B software review platforms — G2, Trustpilot, and Capterra — into a single standardized interface.

## What It Does

Instead of integrating with three separate review platforms, you hit one API and get back a consistent review format regardless of source. Useful for:

- Embedding reviews on a product or marketing website
- Building reputation management dashboards
- Receiving webhook notifications when new reviews are submitted

## Stack

- **Runtime:** Node.js
- **Framework:** Express 4.18.2
- **HTTP client:** axios 1.6.0
- **Other:** uuid 9.0.0
- **Port:** 3000 (override with `PORT` env var)

## Getting Started

```bash
git clone https://github.com/Gabangxa/reviewrelay-api.git
cd reviewrelay-api
npm install
node server.js
```

Server runs at `http://localhost:3000`. Visit `/docs` for the HTML documentation or `/openapi.json` for the OpenAPI 3.0.3 spec.

## Authentication

Include your API key in the `x-api-key` request header. Three demo keys are available:

| Key | Plan | Rate Limit |
|---|---|---|
| `demo-key-123` | Free | 60 req/min |
| `indie-key-456` | Indie | 300 req/min |
| `studio-key-789` | Studio | 1000 req/min |

Missing or invalid keys return `401 Unauthorized`.

## Endpoints

| Method | Path | Auth | Description |
|---|---|---|---|
| `GET` | `/v1/reviews` | Yes | Fetch reviews from a single platform |
| `GET` | `/v1/reviews/aggregate` | Yes | Merge reviews across multiple platforms |
| `GET` | `/v1/profiles/search` | Yes | Search company profiles by name or ID |
| `POST` | `/v1/webhooks` | Yes | Register a webhook URL |
| `GET` | `/v1/webhooks` | Yes | List registered webhooks |
| `GET` | `/v1/platforms` | No | List supported platforms |
| `GET` | `/health` | No | Health check |
| `GET` | `/docs` | No | HTML documentation |

### GET /v1/reviews

Fetch reviews from a single platform.

| Param | Required | Description |
|---|---|---|
| `platform` | Yes | `trustpilot`, `g2`, or `capterra` |
| `profile_id` | Yes | Company identifier |
| `limit` | No | Max results (default: 10, max: 100) |

```bash
curl -H "x-api-key: demo-key-123" \
  "http://localhost:3000/v1/reviews?platform=trustpilot&profile_id=acme-corp"
```

### GET /v1/reviews/aggregate

Merge reviews from multiple platforms in one call.

| Param | Required | Description |
|---|---|---|
| `platforms` | Yes | Comma-separated list (e.g. `trustpilot,g2,capterra`) |
| `profile_id` | Yes | Company identifier |
| `limit` | No | Max results per platform |

```bash
curl -H "x-api-key: demo-key-123" \
  "http://localhost:3000/v1/reviews/aggregate?platforms=trustpilot,g2,capterra&profile_id=acme-corp"
```

Response includes a `by_platform` breakdown showing review counts per source.

### GET /v1/profiles/search

Search for company profiles by name or ID (case-insensitive).

| Param | Required | Description |
|---|---|---|
| `q` | Yes | Search term |
| `platform` | No | Filter results to a specific platform |

```bash
curl -H "x-api-key: demo-key-123" \
  "http://localhost:3000/v1/profiles/search?q=acme"
```

### POST /v1/webhooks

Register a webhook to be notified of new reviews.

**Request body:**

```json
{
  "url": "https://your-site.com/webhook",
  "profile_id": "acme-corp",
  "platforms": ["trustpilot", "g2"]
}
```

Returns `201 Created` with the registered webhook object including a UUID.

```bash
curl -X POST \
  -H "x-api-key: demo-key-123" \
  -H "Content-Type: application/json" \
  -d '{"url":"https://your-site.com/hook","profile_id":"acme-corp","platforms":["g2"]}' \
  "http://localhost:3000/v1/webhooks"
```

### GET /v1/platforms

List all supported platforms. No authentication required.

```bash
curl "http://localhost:3000/v1/platforms"
```

## Review Object Schema

```json
{
  "id": "string",
  "platform": "trustpilot | g2 | capterra",
  "profile_id": "string",
  "rating": 4.5,
  "title": "string",
  "body": "string",
  "author": "string",
  "date": "2026-01-15T00:00:00.000Z",
  "verified": true,
  "url": "https://..."
}
```

## Supported Platforms

| Platform | Slug | Status |
|---|---|---|
| Trustpilot | `trustpilot` | Active |
| G2 | `g2` | Active |
| Capterra | `capterra` | Active |

## Project Structure

```
reviewrelay-api/
├── server.js              # Express app entry point
├── package.json
├── openapi.json           # OpenAPI 3.0.3 spec
├── data/
│   └── mock-reviews.js    # In-memory mock review data
├── middleware/
│   └── auth.js            # API key authentication
├── routes/
│   ├── reviews.js
│   ├── profiles.js
│   ├── webhooks.js
│   └── platforms.js
├── views/                 # HTML docs template
└── public/                # Static assets + landing page
```

## Deployment

Import the repository directly into [Replit](https://replit.com) for one-click cloud hosting.

## Current Limitations

- **Mock data only** — no real calls are made to G2, Trustpilot, or Capterra. Test data is seeded for `profile_id: acme-corp`.
- **Webhooks are in-memory** — registered webhooks are lost on server restart (no database).
- **Rate limits are informational** — the limits defined per API key are not enforced in code.

## License

MIT
