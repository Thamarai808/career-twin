"use client";

import { useState, useEffect } from "react";
import { Target, CheckCircle2, XCircle, ArrowRight } from "lucide-react";

export default function CareerMatchPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchCareerMatch = async () => {
    setLoading(true);
    setError(false);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

    try {
      const profileRes = await fetch("/api/profile");
      const profileData = await profileRes.json();
      const p = profileData.profile || {};

      const payload = {
        skills: p.interests || ["JavaScript"], 
        projects: [],
        careerGoal: p.careerGoal || "Software Developer",
        education: p.education || {}
      };

      const res = await fetch("/api/ai/career-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        const result = await res.json();
        setData(result);
      } else {
        setError(true);
      }
    } catch (e) {
      console.error("Error fetching career match", e);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCareerMatch();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col h-[50vh] items-center justify-center text-slate-400 gap-4">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        <p>Finding your best career match...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex flex-col h-[50vh] items-center justify-center text-slate-400 gap-4">
        <p className="text-rose-400">Could not calculate match. The AI service may be unavailable or timed out.</p>
        <button onClick={fetchCareerMatch} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors">
          Retry Analysis
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
          <Target className="mr-3 text-purple-400 h-8 w-8" />
          Career Match Analysis
        </h1>
        <p className="text-slate-400">AI-powered analysis of your profile against your target career.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 shadow-sm text-center">
        <h2 className="text-2xl font-bold text-white mb-2">{data.career}</h2>
        <div className="flex items-center justify-center my-6">
          <div className="relative w-48 h-48 flex items-center justify-center rounded-full border-8 border-slate-800">
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle cx="96" cy="96" r="88" fill="none" stroke="#6366f1" strokeWidth="16" strokeDasharray="552" strokeDashoffset={552 - (552 * data.matchScore) / 100} className="transition-all duration-1000 ease-out" />
            </svg>
            <div className="text-5xl font-extrabold text-white">{data.matchScore}%</div>
            <div className="absolute bottom-8 text-sm text-slate-400 font-medium">Match</div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-emerald-400 flex items-center mb-4">
            <CheckCircle2 className="mr-2 h-5 w-5" /> Current Strengths
          </h3>
          <ul className="space-y-3">
            {data.strengths?.map((item: string, idx: number) => (
              <li key={idx} className="flex items-start text-slate-300">
                <span className="text-emerald-500 mr-2">•</span> {item}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-rose-400 flex items-center mb-4">
            <XCircle className="mr-2 h-5 w-5" /> Key Missing Skills
          </h3>
          <ul className="space-y-3">
            {data.skillGaps?.map((gap: any, idx: number) => (
              <li key={idx} className="flex items-start text-slate-300">
                <span className="text-rose-500 mr-2">•</span> 
                <span>
                  {gap.skill} <span className="text-xs ml-2 px-2 py-0.5 bg-slate-800 text-slate-400 rounded-full">{gap.priority}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-indigo-900/20 border border-indigo-500/30 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-indigo-300 mb-4">Recommended Next Steps</h3>
        <div className="space-y-3">
          {data.recommendations?.map((rec: string, idx: number) => (
            <div key={idx} className="flex items-start bg-slate-900/50 p-3 rounded-lg border border-indigo-500/10">
              <ArrowRight className="h-5 w-5 text-indigo-400 mr-3 shrink-0" />
              <p className="text-slate-300">{rec}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
