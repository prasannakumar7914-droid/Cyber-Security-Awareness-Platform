import React, { useState } from "react";

const SAMPLES = [
  {
    label: "Digital Arrest Scam",
    mode: "text",
    value:
      "URGENT: Cyber Crime Police cell has registered an FIR against your Aadhaar for a parcel seized with illegal items. Stay on WhatsApp video call and do not disconnect or tell anyone."
  },
  {
    label: "Homoglyph / Lookalike URL",
    mode: "url",
    value: "https://g\u043eogle-login-verify.xyz/signin"
  },
  {
    label: "Malicious APK / OTP Hook",
    mode: "text",
    value:
      "Your bank account will be blocked within 2 hours. Install this APK from link and share your OTP to complete KYC."
  }
];

export default function AnalyzerForm({ onAnalyze, loading }) {
  const [mode, setMode] = useState("text");
  const [inputValue, setInputValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!inputValue.trim() || loading) return;
    onAnalyze(mode, inputValue.trim());
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode("text")}
            className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition ${
              mode === "text" ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Message / Text
          </button>
          <button
            type="button"
            onClick={() => setMode("url")}
            className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition ${
              mode === "url" ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            URL / Link
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SAMPLES.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => {
                setMode(s.mode);
                setInputValue(s.value);
              }}
              className="text-xs px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-medium"
            >
              Try: {s.label}
            </button>
          ))}
        </div>
      </div>

      {mode === "text" ? (
        <textarea
          rows={5}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Paste a suspicious SMS, email, WhatsApp message, or call script..."
          className="w-full rounded-lg border border-slate-300 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      ) : (
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Paste a URL (e.g., https://example.com/login)"
          className="w-full rounded-lg border border-slate-300 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      )}

      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">
          100% offline heuristic engine • Saved locally in your browser only
        </span>
        <button
          type="submit"
          disabled={loading || !inputValue.trim()}
          className="px-5 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Analyze Risk"}
        </button>
      </div>
    </form>
  );
}
