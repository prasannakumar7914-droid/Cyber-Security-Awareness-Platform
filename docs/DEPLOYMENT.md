# Deployment & Production Checklist

1. **Environment & Origins:** Set `PORT` and `CLIENT_ORIGIN` for the Express backend (`server/src/index.js`).
2. **HTTPS & Reverse Proxy:** Terminate TLS at a reverse proxy (Nginx/Caddy) in production.
3. **Rate Limiting:** Tune `express-rate-limit` in `server/src/middleware/security.js` for expected traffic.
4. **Privacy:** History is persisted only in browser `localStorage`; no third-party threat intelligence APIs or external telemetry are called.
