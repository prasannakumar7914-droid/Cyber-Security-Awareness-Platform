import {
  DIGITAL_ARREST_RULES,
  PHISHING_RULES,
  MALICIOUS_APP_RULES
} from "../data/patterns.js";
import { analyzeUrl } from "./urlAnalyzer.js";
import { computeRiskSummary } from "./riskScorer.js";

const URL_REGEX = /\b((?:https?:\/\/|www\.)[^\s<>()]+|(?:[a-z0-9-]+\.)+(?:com|net|org|edu|gov|in|io|co|xyz|top|click|zip|app|link)(?:\/[^\s<>()]*)?)/gi;

export function extractUrls(text) {
  const matches = text.match(URL_REGEX) || [];
  return Array.from(new Set(matches.map((u) => u.replace(/[.,!?;:]+$/, ""))));
}

export function analyzeText(rawText) {
  const text = rawText || "";
  const flags = [];
  const allRules = [...DIGITAL_ARREST_RULES, ...PHISHING_RULES, ...MALICIOUS_APP_RULES];

  for (const rule of allRules) {
    const match = text.match(rule.pattern);
    if (match) {
      flags.push({
        id: rule.id,
        category: rule.category,
        label: rule.label,
        weight: rule.weight,
        matchedSnippet: match[0],
        explanation: rule.explanation,
        recommendation: rule.recommendation
      });
    }
  }

  const lettersOnly = text.replace(/[^a-zA-Z]/g, "");
  if (lettersOnly.length >= 20) {
    const upperCount = (lettersOnly.match(/[A-Z]/g) || []).length;
    if (upperCount / lettersOnly.length > 0.65) {
      flags.push({
        id: "tx-excessive-caps",
        category: "Phishing Indicator",
        label: "High-Pressure All-Caps Formatting",
        weight: 8,
        explanation: "Heavy use of capital letters is often used to create alarm or simulate official notices.",
        recommendation: "Read calmly and verify the sender through an independent official source."
      });
    }
  }

  const urls = extractUrls(text);
  const urlAnalyses = urls.map((u) => ({
    url: u,
    ...analyzeUrl(u)
  }));

  for (const item of urlAnalyses) {
    if (item.score >= 25) {
      flags.push({
        id: `tx-embedded-url-${item.url}`,
        category: "URL Heuristic",
        label: `Suspicious Link Detected (${item.level} Risk: ${item.score}/100)`,
        weight: Math.min(25, Math.round(item.score * 0.35)),
        matchedSnippet: item.url,
        explanation: `The message contains a link with risk indicators: ${item.flags.map((f) => f.label).join(", ")}.`,
        recommendation: "Avoid opening embedded links from unexpected messages; visit official sites directly."
      });
    }
  }

  const summary = computeRiskSummary(flags, urls);
  return {
    type: "text",
    ...summary,
    urlAnalyses
  };
}
