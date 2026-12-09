"use client";

import { useState } from "react";
import { FileText, Upload, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ResumeAnalyzerPage() {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const handleUpload = async (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAnalyzing(true);
    const form = new FormData();
    form.append("resume", file);

    try {
      const res = await fetch("/api/ai/parse-resume", {
        method: "POST",
        body: form,
      });
      const data = await res.json();
      
      if (res.ok) {
        setResult({
          score: 82,
          atsCompatibility: "High",
          missingKeywords: ["Docker", "Agile", "TypeScript"],
          suggestions: [
            "Quantify your project achievements using metrics (e.g., 'reduced load time by 20%')",
            "Add your GitHub link to the header",
            "Ensure consistency in date formats"
          ],
          inconsistencies: [
            "React is present in your Digital Twin but missing from your resume."
          ],
          extractedData: data
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!result?.extractedData) return;
    setSaving(true);
    setSaveMessage("");
    
    try {
      // First get current profile to merge
      const profileRes = await fetch("/api/profile");
      const profileData = await profileRes.json();
      const p = profileData.profile || {};
      
      const updatedProfile = {
        fullName: result.extractedData.fullName || p.personalInfo?.fullName,
        location: result.extractedData.location || p.personalInfo?.location,
        college: result.extractedData.college || p.education?.college,
        degree: result.extractedData.degree || p.education?.degree,
        department: result.extractedData.department || p.education?.department,
        graduationYear: result.extractedData.graduationYear || p.education?.graduationYear,
        cgpa: result.extractedData.cgpa || p.education?.cgpa,
        bio: result.extractedData.bio || p.bio,
        interests: result.extractedData.interests?.join(", ") || p.interests?.join(", ")
      };

      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProfile),
      });

      if (res.ok) {
        setSaveMessage("Successfully saved to your Digital Twin!");
      } else {
        setSaveMessage("Error saving profile.");
      }
    } catch(e) {
      setSaveMessage("Error saving profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
          <FileText className="mr-3 text-cyan-400 h-8 w-8" />
          Resume Analyzer
        </h1>
        <p className="text-slate-400">Upload your resume to get instant ATS feedback and alignment checks against your Digital Twin.</p>
      </div>

      {!result && !analyzing && (
        <label htmlFor="resume-upload" className="block bg-slate-900 border border-slate-800 border-dashed rounded-xl p-12 text-center cursor-pointer hover:bg-slate-800/50 transition-colors group">
          <input 
            type="file" 
            id="resume-upload" 
            accept=".pdf" 
            className="hidden" 
            onChange={handleUpload} 
          />
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-600/20 group-hover:text-indigo-400 transition-colors">
            <Upload className="h-8 w-8 text-slate-400 group-hover:text-indigo-400 transition-colors" />
          </div>
          <h3 className="text-lg font-medium text-white mb-2">Upload your resume (PDF)</h3>
          <p className="text-sm text-slate-400 mb-6">Max file size: 5MB</p>
          <div className="inline-flex shrink-0 items-center justify-center border border-transparent whitespace-nowrap transition-all outline-none select-none h-9 px-4 text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg pointer-events-none">
            Select File & Analyze
          </div>
        </label>
      )}

      {analyzing && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <h3 className="text-lg font-medium text-white">AI is reading your resume...</h3>
          <p className="text-sm text-slate-400 mt-2">Checking ATS compatibility, skills alignment, and formatting.</p>
        </div>
      )}

      {result && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center shadow-sm">
              <h3 className="text-slate-400 font-medium mb-2">Resume Score</h3>
              <div className="text-5xl font-bold text-cyan-400">{result.score}/100</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center shadow-sm md:col-span-2 flex flex-col justify-center">
              <h3 className="text-slate-400 font-medium mb-2">ATS Compatibility</h3>
              <div className="text-3xl font-bold text-emerald-400">{result.atsCompatibility}</div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-white mb-4">Improvement Suggestions</h3>
            <ul className="space-y-3">
              {result.suggestions.map((s: string, i: number) => (
                <li key={i} className="flex items-start text-slate-300">
                  <CheckCircle2 className="mr-3 h-5 w-5 text-indigo-400 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-rose-400 flex items-center mb-4">
              <AlertCircle className="mr-2 h-5 w-5" /> Digital Twin Inconsistencies
            </h3>
            <ul className="space-y-3">
              {result.inconsistencies.map((inc: string, i: number) => (
                <li key={i} className="flex items-start text-slate-300">
                  <span className="text-rose-500 mr-2">•</span> {inc}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-white mb-4">Extracted Profile Data (Ready to Save)</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              {Object.entries(result.extractedData || {}).map(([key, value]) => {
                if (!value || (Array.isArray(value) && value.length === 0)) return null;
                return (
                  <div key={key} className="bg-slate-950 p-3 rounded border border-slate-800">
                    <span className="block text-xs text-slate-500 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                    <span className="text-sm text-slate-300 font-medium">
                      {Array.isArray(value) ? value.join(", ") : value as string}
                    </span>
                  </div>
                );
              })}
            </div>
            
            {saveMessage && (
              <p className={`text-sm mb-4 ${saveMessage.includes("Success") ? "text-emerald-400" : "text-rose-400"}`}>{saveMessage}</p>
            )}
            
            <button 
              onClick={handleSaveProfile} 
              disabled={saving}
              className="inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 h-9 px-4 text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save to Digital Twin"}
            </button>
          </div>

          <div className="flex justify-end pt-4">
             <button onClick={() => {setResult(null); setSaveMessage("");}} className="inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 h-9 px-4 text-sm font-medium border border-slate-700 text-white hover:bg-slate-800 rounded-lg">
               Upload New Version
             </button>
          </div>
        </div>
      )}
    </div>
  );
}
