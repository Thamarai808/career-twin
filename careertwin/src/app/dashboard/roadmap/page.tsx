"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, Circle, Map as MapIcon, ArrowRight } from "lucide-react";

export default function RoadmapPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchRoadmap = async () => {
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

      const res = await fetch("/api/ai/roadmap", {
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
      console.error("Error fetching roadmap", e);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmap();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col h-[50vh] items-center justify-center text-slate-400 gap-4">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        <p>Generating personalized roadmap...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex flex-col h-[50vh] items-center justify-center text-slate-400 gap-4">
        <p className="text-rose-400">Could not generate roadmap. The AI service may be unavailable or timed out.</p>
        <button onClick={fetchRoadmap} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors">
          Retry Analysis
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
          <MapIcon className="mr-3 text-indigo-400 h-8 w-8" />
          Personalized Learning Roadmap
        </h1>
        <p className="text-slate-400">Your AI-generated step-by-step path to becoming a Full Stack Developer.</p>
      </div>

      <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-800 before:to-transparent">
        {data.phases?.map((phase: any, idx: number) => (
          <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-950 bg-indigo-500 text-slate-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              {idx + 1}
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg text-white">{phase.name}</h3>
                <span className="text-sm font-medium text-indigo-400 bg-indigo-900/30 px-3 py-1 rounded-full">{phase.weeks}</span>
              </div>
              <div className="space-y-4">
                {phase.items.map((item: any, i: number) => (
                  <div key={i} className="flex flex-col gap-2 p-3 bg-slate-950 rounded-lg border border-slate-800 hover:border-indigo-500/50 transition-colors cursor-pointer group/item">
                    <div className="flex items-start gap-3">
                      {item.status === "Completed" ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-500 mt-0.5 shrink-0 group-hover/item:text-indigo-400 transition-colors" />
                      )}
                      <div>
                        <h4 className="text-sm font-medium text-slate-200">{item.topic}</h4>
                        <p className="text-xs text-slate-400 mt-1">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
