import { SUSPICIOUS_TLDS, BRAND_LOOKALIKES, HOMOGLYPH_MAP } from "../data/patterns.js";
import { computeRiskSummary } from "./riskScorer.js";

function normalizeHomoglyphs(str) {
  let normalized = "";
  let replacedAny = false;
  for (const ch of str) {
    if (HOMOGLYPH_MAP[ch]) {
      normalized += HOMOGLYPH_MAP[ch];
      replacedAny = true;
    } else {
      normalized += ch;
    }
  }
  return { normalized, replacedAny };
}

function levenshteinDistance(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export function analyzeUrl(rawUrl) {
  const trimmed = (rawUrl || "").trim();
  const flags = [];
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `http://${trimmed}`;

  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    flags.push({
      id: "url-malformed",
      category: "URL Heuristic",
      label: "Malformed or Invalid URL Structure",
      weight: 25,
      explanation: "The link could not be parsed as a standard web address.",
      recommendation: "Do not visit malformed or obfuscated links."
    });
    return { type: "url", input: trimmed, ...computeRiskSummary(flags) };
  }

  const hostname = parsed.hostname.toLowerCase();

  if (/^(\d{1,3}\.){3}\d{1,3}$/.test(hostname) || hostname.includes(":")) {
    flags.push({
      id: "url-ip-host",
      category: "URL Heuristic",
      label: "Direct IP Address Used Instead of Domain",
      weight: 30,
      matchedSnippet: hostname,
      explanation: "Legitimate public websites rarely ask users to log in or submit details via a raw IP address.",
      recommendation: "Avoid entering credentials or personal data on IP-based URLs."
    });
  }

  const { normalized, replacedAny } = normalizeHomoglyphs(hostname);
  if (hostname.includes("xn--") || replacedAny || /[^\x00-\x7F]/.test(hostname)) {
    flags.push({
      id: "url-homoglyph",
      category: "URL Heuristic",
      label: "Homoglyph / Internationalized Domain (IDN) Risk",
      weight: 35,
      matchedSnippet: hostname,
      explanation: "Lookalike characters (homoglyphs) or punycode ('xn--') can make a fake domain visually mimic a trusted brand.",
      recommendation: "Inspect the domain carefully and navigate via bookmarks or official search rather than clicking lookalike links."
    });
  }

  const parts = hostname.split(".").filter(Boolean);
  const tld = parts.length > 1 ? parts[parts.length - 1] : "";
  if (SUSPICIOUS_TLDS.has(tld)) {
    flags.push({
      id: "url-suspicious-tld",
      category: "URL Heuristic",
      label: `High-Risk Top-Level Domain (.${tld})`,
      weight: 18,
      matchedSnippet: `.${tld}`,
      explanation: `Certain TLDs like .${tld} frequently appear in phishing campaigns and short-lived scam domains.`,
      recommendation: "Verify the organization's official domain before trusting links using unfamiliar extensions."
    });
  }

  const sld = parts.length >= 2 ? parts[parts.length - 2] : hostname;
  const cleanSld = normalized.split(".").filter(Boolean).slice(-2, -1)[0] || sld;
  for (const brand of BRAND_LOOKALIKES) {
    if (cleanSld !== brand) {
      const dist = levenshteinDistance(cleanSld, brand);
      const containsBrandWithExtra = cleanSld.includes(brand) && cleanSld.length > brand.length;
      if ((brand.length >= 4 && dist === 1) || containsBrandWithExtra) {
        flags.push({
          id: `url-typosquat-${brand}`,
          category: "URL Heuristic",
          label: `Possible Lookalike Domain Targeting "${brand}"`,
          weight: 28,
          matchedSnippet: hostname,
          explanation: `The domain label "${cleanSld}" closely resembles "${brand}" and may be a typosquatting lure.`,
          recommendation: `Check spelling carefully and go directly to the official ${brand} website.`
        });
        break;
      }
    }
  }

  if (parsed.username || parsed.password || trimmed.includes("@")) {
    flags.push({
      id: "url-at-trick",
      category: "URL Heuristic",
      label: "URL Contains '@' Symbol",
      weight: 26,
      explanation: "Attackers sometimes place a decoy brand before '@' so browsers treat the part after '@' as the real host.",
      recommendation: "Do not trust links containing '@' in the address portion."
    });
  }

  if (parts.length >= 4) {
    flags.push({
      id: "url-deep-subdomains",
      category: "URL Heuristic",
      label: "Excessive Subdomains",
      weight: 14,
      matchedSnippet: hostname,
      explanation: "Multiple chained subdomains can hide the true root domain on mobile screens.",
      recommendation: "Look at the primary domain right before the first slash ('/'), not leading subdomains."
    });
  }

  if (parsed.protocol === "http:" && hostname !== "localhost") {
    flags.push({
      id: "url-unencrypted-http",
      category: "URL Heuristic",
      label: "Unencrypted HTTP Connection",
      weight: 12,
      explanation: "Plain HTTP does not encrypt traffic in transit, making login or form submissions vulnerable on untrusted networks.",
      recommendation: "Ensure sensitive pages use HTTPS and a valid certificate."
    });
  }

  return {
    type: "url",
    input: trimmed,
    parsedHost: hostname,
    ...computeRiskSummary(flags)
  };
}
