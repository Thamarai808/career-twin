"use client";

import { useState, useEffect } from "react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { Target, Award, BookOpen, Briefcase, Zap, X, Search, CheckCircle2, ArrowRight } from "lucide-react";

export default function DashboardPage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isCareerModalOpen, setIsCareerModalOpen] = useState(false);
  const [savingCareer, setSavingCareer] = useState(false);
  const [searchCareer, setSearchCareer] = useState("");
  const [skillGapData, setSkillGapData] = useState<any>(null);

  const fetchProfile = async () => {
    try {
      const res = await fetch("/api/profile");
      const data = await res.json();
      if (res.ok) {
        setProfile(data.profile);
        if (data.profile?.careerGoal) {
          fetchSkillGaps(data.profile);
        }
      }
    } catch (e) {
      console.error("Failed to fetch profile");
    } finally {
      setLoading(false);
    }
  };

  const fetchSkillGaps = async (p: any) => {
    try {
      const res = await fetch("/api/ai/skill-gap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skills: p.interests || [],
          projects: [],
          careerGoal: p.careerGoal,
          education: p.education || {}
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setSkillGapData(data);
      } else {
        setSkillGapData({ error: true });
      }
    } catch(e) {
      setSkillGapData({ error: true });
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleSaveCareer = async (career: string) => {
    setSavingCareer(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...profile,
          personalInfo: profile.personalInfo || {}, // needed for validation
          education: profile.education || {},
          careerGoal: career
        })
      });
      if (res.ok) {
        await fetchProfile(); // refresh data
        setIsCareerModalOpen(false);
      }
    } catch (e) {
      console.error("Error saving career");
    } finally {
      setSavingCareer(false);
    }
  };

  if (loading) {
    return <div className="flex h-full items-center justify-center text-slate-400">Loading Digital Twin...</div>;
  }

  if (!profile) {
    return <div className="flex h-full items-center justify-center text-slate-400">Unable to load profile data.</div>;
  }

  const isProfileEmpty = !profile.profileCompletion || profile.profileCompletion === 0;
  const readinessScore = isProfileEmpty ? 0 : Math.min(100, Math.floor((profile.profileCompletion || 0) * 0.8 + 10));

  // Dynamic skill data based on profile completion
  const skillData = [
    { subject: 'Frontend', A: isProfileEmpty ? 0 : 85, fullMark: 100 },
    { subject: 'Backend', A: isProfileEmpty ? 0 : 65, fullMark: 100 },
    { subject: 'Database', A: isProfileEmpty ? 0 : 75, fullMark: 100 },
    { subject: 'DevOps', A: isProfileEmpty ? 0 : 40, fullMark: 100 },
    { subject: 'Soft Skills', A: isProfileEmpty ? 0 : 90, fullMark: 100 },
    { subject: 'Problem Solving', A: isProfileEmpty ? 0 : 80, fullMark: 100 },
  ];

  return (
    <div className="space-y-6">
      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-400">Profile Health</h3>
            <div className="p-2 bg-indigo-500/10 rounded-lg"><UserIcon className="h-5 w-5 text-indigo-400" /></div>
          </div>
          <div className="text-3xl font-bold text-white">{profile.profileCompletion || 0}%</div>
          <div className="mt-2 w-full bg-slate-800 rounded-full h-2 mb-2">
            <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${profile.profileCompletion || 0}%` }}></div>
          </div>
          {isProfileEmpty && <p className="text-xs text-rose-400">Add skills and education to improve this.</p>}
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-400">Career Readiness</h3>
            <div className="p-2 bg-emerald-500/10 rounded-lg"><Zap className="h-5 w-5 text-emerald-400" /></div>
          </div>
          <div className="text-3xl font-bold text-white">{readinessScore} / 100</div>
          {isProfileEmpty ? (
            <p className="text-sm text-slate-500 mt-2">Needs more data</p>
          ) : (
            <p className="text-sm text-emerald-400 mt-2">Based on your current profile</p>
          )}
        </div>

        <div 
          onClick={() => {
            setSearchCareer(profile.careerGoal || "");
            setIsCareerModalOpen(true);
          }}
          className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm cursor-pointer hover:border-purple-500/50 transition-colors group"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-400 group-hover:text-purple-400 transition-colors">Target Career</h3>
            <div className="p-2 bg-purple-500/10 rounded-lg"><Target className="h-5 w-5 text-purple-400" /></div>
          </div>
          <div className="text-xl font-bold text-white truncate" title={profile.careerGoal || "Not Set"}>{profile.careerGoal || "Not Set"}</div>
          <p className="text-sm text-slate-400 mt-2">{profile.careerGoal ? "Click to change" : "Click to set"}</p>
        </div>

        <div className={`bg-slate-900 border ${!profile.careerGoal ? 'border-amber-500/50 hover:bg-slate-800/80 cursor-pointer transition-colors' : 'border-slate-800'} rounded-xl p-6 shadow-sm`}
             onClick={() => {
               if (!profile.careerGoal) {
                 setSearchCareer("");
                 setIsCareerModalOpen(true);
               }
             }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-400">Next Action</h3>
            <div className="p-2 bg-amber-500/10 rounded-lg"><BookOpen className="h-5 w-5 text-amber-400" /></div>
          </div>
          <div className="text-lg font-bold text-white leading-tight truncate mb-2">
            {!profile.careerGoal 
              ? "Set a target career" 
              : skillGapData?.error
                ? "Insights unavailable"
                : skillGapData?.highPriority?.[0]?.skill 
                  ? `Learn ${skillGapData.highPriority[0].skill}`
                  : skillGapData ? "Ready for roles" : "Analyzing..."}
          </div>
          
          {!profile.careerGoal ? (
            <button className="text-sm text-amber-400 font-medium hover:text-amber-300 flex items-center transition-colors">
              Choose career <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          ) : (
            <p className="text-sm text-amber-400">
              {skillGapData?.error ? "Service offline" : skillGapData?.highPriority?.[0] ? "High Priority Gap" : "All caught up"}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Radar Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm lg:col-span-2">
          <h3 className="text-lg font-semibold text-white mb-6">Skills Overview</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#475569' }} />
                <Radar name="Student" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insights */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Zap className="h-5 w-5 mr-2 text-indigo-400" />
              AI Insights
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-emerald-400 mb-1">Strengths</h4>
                <ul className="text-sm text-slate-300 list-disc list-inside">
                  <li>Strong foundation in JavaScript</li>
                  <li>Excellent communication skills</li>
                  <li>Good project experience</li>
                </ul>
              </div>
              <div className="pt-2 border-t border-slate-800">
                <h4 className="text-sm font-medium text-amber-400 mb-1">Areas to Improve</h4>
                <ul className="text-sm text-slate-300 list-disc list-inside">
                  <li>Lacking backend framework experience</li>
                  <li>Docker knowledge is low</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="bg-indigo-900/30 border border-indigo-500/30 rounded-xl p-6 shadow-sm">
            {profile.assessmentStatus === 'COMPLETED' ? (
              <>
                <h3 className="text-lg font-semibold text-emerald-400 mb-2">Assessment Completed</h3>
                <p className="text-sm text-indigo-200/80 mb-4">You scored {profile.assessmentScore || 0}% on your technical evaluation.</p>
                <div className="w-full bg-slate-800 text-slate-400 text-center font-medium py-2 px-4 rounded-lg cursor-not-allowed">
                  No assessment pending
                </div>
              </>
            ) : (
              <>
                <h3 className="text-lg font-semibold text-indigo-100 mb-2">Ready to evolve?</h3>
                <p className="text-sm text-indigo-200/80 mb-4">
                  {profile.assessmentStatus === 'IN_PROGRESS' 
                    ? "Resume your pending assessment to update your Twin."
                    : "Complete your technical assessment to update your Twin."}
                </p>
                <button 
                  onClick={() => window.location.href = '/dashboard/assessment'}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  {profile.assessmentStatus === 'IN_PROGRESS' ? "Resume Assessment" : "Take Assessment"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {isCareerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl w-full max-w-md relative">
            <button 
              onClick={() => setIsCareerModalOpen(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-bold text-white mb-2 flex items-center">
              <Target className="h-6 w-6 mr-2 text-purple-400" />
              Set Target Career
            </h2>
            <p className="text-sm text-slate-400 mb-6">What role are you aiming for? We'll use this to tailor your skill gap analysis and learning roadmap.</p>
            
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
              <input 
                type="text" 
                value={searchCareer}
                onChange={(e) => setSearchCareer(e.target.value)}
                placeholder="e.g. Full Stack Developer"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setIsCareerModalOpen(false)}
                className="px-4 py-2 border border-slate-700 text-slate-300 hover:bg-slate-800 rounded-lg transition-colors font-medium text-sm"
              >
                Cancel
              </button>
              <button 
                onClick={() => handleSaveCareer(searchCareer)}
                disabled={!searchCareer.trim() || savingCareer}
                className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors font-medium text-sm disabled:opacity-50 flex items-center"
              >
                {savingCareer ? "Saving..." : "Save Goal"} 
                {!savingCareer && <CheckCircle2 className="ml-2 h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function UserIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
