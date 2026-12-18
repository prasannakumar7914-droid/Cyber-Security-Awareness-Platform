export function scoreToLevel(score) {
  if (score >= 75) return "Critical";
  if (score >= 50) return "High";
  if (score >= 25) return "Medium";
  return "Low";
}

export function computeRiskSummary(flags, extractedUrls = []) {
  const rawScore = flags.reduce((sum, flag) => sum + (Number(flag.weight) || 0), 0);
  const distinctCategories = new Set(flags.map((f) => f.category)).size;
  const comboBoost = distinctCategories >= 2 ? Math.min(12, (distinctCategories - 1) * 6) : 0;

  const score = Math.min(100, Math.max(0, rawScore + comboBoost));
  const level = scoreToLevel(score);

  const recommendations = Array.from(
    new Set([
      ...flags.map((f) => f.recommendation).filter(Boolean),
      level === "Low"
        ? "No major scam indicators detected, but always verify unexpected requests independently."
        : "Do not click links, share sensitive codes, or send money based on unverified messages."
    ])
  );

  return {
    score,
    level,
    flagCount: flags.length,
    flags,
    extractedUrls,
    recommendations
  };
}
