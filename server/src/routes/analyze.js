import { Router } from "express";
import { sanitizeString } from "../middleware/security.js";
import { analyzeText } from "../analyzers/textAnalyzer.js";
import { analyzeUrl } from "../analyzers/urlAnalyzer.js";

const router = Router();

router.post("/text", (req, res) => {
  const text = sanitizeString(req.body?.text, 5000);
  if (!text) {
    return res.status(400).json({ error: "Field 'text' is required and must be a non-empty string." });
  }
  const result = analyzeText(text);
  return res.json(result);
});

router.post("/url", (req, res) => {
  const url = sanitizeString(req.body?.url, 2048);
  if (!url) {
    return res.status(400).json({ error: "Field 'url' is required and must be a non-empty string." });
  }
  const result = analyzeUrl(url);
  return res.json(result);
});

export default router;
