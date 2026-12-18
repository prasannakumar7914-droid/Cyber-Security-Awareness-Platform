import React from "react";
import { FlagCard } from "./FlagCard";

const BADGE_STYLES = {
  Low: "bg-emerald-100 text-emerald-800 border-emerald-300",
  Medium: "bg-amber-100 text-amber-800 border-amber-300",
  High: "bg-orange-100 text-orange-800 border-orange-300",
  Critical: "bg-rose-100 text-rose-800 border-rose-300"
};

export default function RiskReport({ report }) {
  if (!report) return null;

  const badgeClass = BADGE_STYLES[report.level] || BADGE_STYLES.Low;

  return (
    <section className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
            Risk Assessment Result
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
            {report.score} <span className="text-base font-normal text-slate-500">/ 100</span>
          </h2>
        </div>
        <span className={`px-3.5 py-1.5 rounded-full text-sm font-bold border ${badgeClass}`}>
          {report.level} Risk
        </span>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-slate-900">Recommended Precautions</h3>
        <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
          {report.recommendations.map((rec, idx) => (
            <li key={idx}>{rec}</li>
          ))}
        </ul>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-900">
          Triggered Indicators ({report.flags.length})
        </h3>
        {report.flags.length === 0 ? (
          <p className="text-sm text-slate-600">No specific risk patterns triggered.</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {report.flags.map((flag, i) => (
              <FlagCard key={`${flag.id}-${i}`} flag={flag} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
