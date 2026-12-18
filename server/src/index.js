import express from "express";
import cors from "cors";
import { apiLimiter } from "./middleware/security.js";
import analyzeRoutes from "./routes/analyze.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "64kb" }));
app.use("/api", apiLimiter);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", mode: "offline-first", timestamp: new Date().toISOString() });
});

app.use("/api/analyze", analyzeRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error while analyzing input." });
});

app.listen(PORT, () => {
  console.log(`Cyber Security Awareness API running on http://localhost:${PORT}`);
});
