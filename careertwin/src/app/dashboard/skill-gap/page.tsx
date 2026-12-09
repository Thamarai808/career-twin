"use client";

import { useState, useEffect } from "react";
import { Zap, AlertTriangle, CheckCircle, Clock, ArrowRight, Edit3, ShieldAlert, Target } from "lucide-react";
import Link from "next/link";

export default function SkillGapPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkillGap = async () => {
      try {
        const profileRes = await fetch("/api/profile");
        const profileData = await profileRes.json();
        const p = profileData.profile || {};
        
        const payload = {
          skills: p.interests || ["JavaScript"], 
          projects: [],
          careerGoal: p.careerGoal,
          education: p.education || {}
        };

        const res = await fetch("/api/ai/skill-gap", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const result = await res.json();
        if (res.ok) {
          setData(result);
        }
      } catch (e) {
        console.error("Error fetching skill gap", e);
      } finally {
        setLoading(false);
      }
    };
    fetchSkillGap();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col h-[50vh] items-center justify-center text-slate-400 gap-4">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        <p>Analyzing your skill gap...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col h-[50vh] items-center justify-center text-slate-400 gap-4">
        <p className="text-rose-400">Could not analyze skill gap. Please try again later.</p>
      </div>
    );
  }

  const renderGaps = (gaps: any[], colorName: string, icon: any) => {
    if (!gaps || gaps.length === 0) {
      return (
        <div className="py-8 text-center bg-slate-950/50 rounded-lg border border-slate-800/50 border-dashed">
          <p className={`text-${colorName}-400/70 text-sm flex items-center justify-center`}>
            <CheckCircle className="w-4 h-4 mr-2" /> No gaps found in this category. Great job!
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {gaps.map((item: any, idx: number) => (
          <div key={idx} className="border border-slate-800 bg-slate-950/50 rounded-xl p-5 hover:border-slate-700 transition-colors">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-2">
              <h3 className="text-lg font-bold text-white flex items-center">
                {item.skill}
              </h3>
              <span className={`text-xs font-semibold px-3 py-1 bg-${colorName}-900/30 text-${colorName}-400 rounded-full border border-${colorName}-500/20 shadow-sm`}>
                {item.gap}% Gap
              </span>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-slate-300 mb-5">
              <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800/50">
                <span className="block text-slate-500 text-xs font-medium mb-1 uppercase tracking-wider">Current Level</span>
                <span className="font-semibold text-slate-200">{item.currentLevel || "Beginner"}</span>
              </div>
              <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800/50">
                <span className="block text-slate-500 text-xs font-medium mb-1 uppercase tracking-wider">Required</span>
                <span className="font-semibold text-white">{item.requiredLevel || "Advanced"}</span>
              </div>
              <div className="md:col-span-2 bg-slate-900/50 p-3 rounded-lg border border-slate-800/50 flex flex-col justify-center">
                <span className="block text-slate-500 text-xs font-medium mb-1 uppercase tracking-wider">Estimated Time</span>
                <span className="font-medium text-slate-300 flex items-center">
                  <Clock className="w-4 h-4 mr-1.5 text-slate-400"/> {item.estimatedTime || "4 weeks"}
                </span>
              </div>
            </div>
            
            <div className="space-y-1.5 mb-4">
              <div className="flex justify-between text-xs text-slate-500 font-medium">
                <span>Proficiency Progress</span>
                <span>{100 - item.gap}%</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div 
                  className={`bg-${colorName}-500 h-full transition-all duration-1000 ease-out`} 
                  style={{ width: `${100 - item.gap}%` }}
                  role="progressbar"
                  aria-valuenow={100 - item.gap}
                  aria-valuemin={0}
                  aria-valuemax={100}
                ></div>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-800/50 mt-4">
               <Link href="/dashboard/roadmap" className={`text-sm text-${colorName}-400 hover:text-${colorName}-300 flex items-center font-medium transition-colors`}>
                 View Learning Path <ArrowRight className="w-4 h-4 ml-1.5" />
               </Link>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
           <Target className="w-32 h-32" />
        </div>
        <div className="relative z-10">
          <h1 className="text-3xl font-bold text-white mb-2">My Skill Gap</h1>
          <div className="flex flex-col sm:flex-row sm:items-center text-slate-400 gap-2">
            <span>Comparing your current profile against:</span> 
            <span className="font-semibold text-indigo-300 bg-indigo-900/30 px-3 py-1 rounded-full border border-indigo-500/20 flex items-center">
              <Target className="w-3.5 h-3.5 mr-1.5" />
              {data.target}
            </span>
          </div>
        </div>
        <Link href="/dashboard" className="shrink-0 z-10 inline-flex items-center justify-center px-4 py-2 border border-slate-700 hover:bg-slate-800 text-slate-300 rounded-lg text-sm font-medium transition-colors">
          <Edit3 className="w-4 h-4 mr-2" /> Change Goal
        </Link>
      </div>

      <div className="space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm">
          <h2 className="text-xl font-bold text-rose-400 flex items-center mb-6 pb-4 border-b border-slate-800">
            <ShieldAlert className="mr-2.5 h-6 w-6" />
            High Priority Gaps
            <span className="ml-auto text-sm font-normal text-slate-500 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">Critical skills missing</span>
          </h2>
          {renderGaps(data.highPriority, "rose", <AlertTriangle className="w-5 h-5" />)}
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm">
          <h2 className="text-xl font-bold text-amber-400 flex items-center mb-6 pb-4 border-b border-slate-800">
            <AlertTriangle className="mr-2.5 h-6 w-6" />
            Medium Priority Gaps
            <span className="ml-auto text-sm font-normal text-slate-500 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">Good to have</span>
          </h2>
          {renderGaps(data.mediumPriority, "amber", <AlertTriangle className="w-5 h-5" />)}
        </div>
        
        {data.lowPriority && data.lowPriority.length > 0 && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-emerald-400 flex items-center mb-6 pb-4 border-b border-slate-800">
              <Zap className="mr-2.5 h-6 w-6" />
              Low Priority Gaps
              <span className="ml-auto text-sm font-normal text-slate-500 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">Nice to have</span>
            </h2>
            {renderGaps(data.lowPriority, "emerald", <CheckCircle className="w-5 h-5" />)}
          </div>
        )}
      </div>
    </div>
  );
}
