# API Contracts

## `GET /api/health`
Returns `{ "status": "ok", "mode": "offline-first", "timestamp": "..." }`.

## `POST /api/analyze/text`
- **Request:** `{ "text": "string (max 5000 chars)" }`
- **Response:** `{ "type": "text", "score": number, "level": "Low|Medium|High|Critical", "flagCount": number, "flags": [...], "extractedUrls": [...], "urlAnalyses": [...], "recommendations": [...] }`

## `POST /api/analyze/url`
- **Request:** `{ "url": "string (max 2048 chars)" }`
- **Response:** `{ "type": "url", "input": "string", "parsedHost": "string", "score": number, "level": "Low|Medium|High|Critical", "flagCount": number, "flags": [...], "recommendations": [...] }`
