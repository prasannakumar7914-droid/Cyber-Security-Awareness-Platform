import React, { useState } from "react";
import AnalyzerForm from "./components/AnalyzerForm";
import RiskReport from "./components/RiskReport";
import { loadHistory, saveHistoryEntry, clearHistory } from "./utils/storage";

export default function App() {
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState(() => loadHistory());

  async function handleAnalyze(mode, value) {
    setLoading(true);
    setError("");
    try {
      const endpoint = mode === "url" ? "/api/analyze/url" : "/api/analyze/text";
      const payload = mode === "url" ? { url: value } : { text: value };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Analysis failed.");
      }

      setReport(data);
      const updated = saveHistoryEntry({ mode, input: value, score: data.score, level: data.level });
      setHistory(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-slate-900 text-white py-6 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold">Cyber Security Awareness & Scam Risk Analyzer</h1>
          <p className="text-sm text-slate-300 mt-1">
            Educational heuristic scanner for digital arrest scams, phishing lures, malicious app prompts, and lookalike links.
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3.5 text-xs text-amber-900">
          <strong>Educational Disclaimer:</strong> Heuristic pattern scoring supports awareness and triage only. It cannot guarantee whether a message or link is safe or malicious.
        </div>

        <AnalyzerForm onAnalyze={handleAnalyze} loading={loading} />

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-lg p-3.5 text-sm">
            {error}
          </div>
        )}

        <RiskReport report={report} />

        <section className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">Recent Local Checks (Browser Only)</h2>
            {history.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  clearHistory();
                  setHistory([]);
                }}
                className="text-xs text-rose-600 hover:underline"
              >
                Clear History
              </button>
            )}
          </div>
          {history.length === 0 ? (
            <p className="text-xs text-slate-500">No local checks saved yet.</p>
          ) : (
            <ul className="divide-y divide-slate-100 text-sm">
              {history.map((item) => (
                <li key={item.id} className="py-2 flex items-center justify-between gap-3">
                  <span className="truncate text-slate-700">
                    <strong className="uppercase text-xs text-slate-500 mr-2">[{item.mode}]</strong>
                    {item.input}
                  </span>
                  <span className="text-xs font-semibold shrink-0 px-2.5 py-0.5 rounded bg-slate-100 text-slate-800">
                    {item.level} ({item.score})
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
