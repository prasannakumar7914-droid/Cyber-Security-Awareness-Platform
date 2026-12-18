import React from "react";

export function FlagCard({ flag }) {
  return (
    <div className="border border-slate-200 rounded-lg p-4 bg-slate-50 space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
          {flag.category}
        </span>
        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-200 text-slate-800">
          +{flag.weight} pts
        </span>
      </div>
      <h4 className="font-semibold text-slate-900 text-sm">{flag.label}</h4>
      {flag.matchedSnippet && (
        <p className="text-xs font-mono bg-white border border-slate-200 rounded px-2 py-1 text-slate-700 break-all">
          Match: {flag.matchedSnippet}
        </p>
      )}
      <p className="text-sm text-slate-700">{flag.explanation}</p>
      <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded p-2">
        <strong>Action:</strong> {flag.recommendation}
      </p>
    </div>
  );
}
