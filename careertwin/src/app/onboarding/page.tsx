"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Brain, ChevronRight, ChevronLeft } from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Simplified form state for demo
  const [formData, setFormData] = useState({
    dob: "",
    location: "",
    cgpa: "",
    semester: "",
    skills: [] as string[],
    careerGoal: "",
  });

  const handleNext = () => setStep((s) => Math.min(s + 1, 7));
  const handlePrev = () => setStep((s) => Math.max(s - 1, 1));

  const handleComplete = async () => {
    setLoading(true);
    // In a real implementation, we would save the data to the API here
    // For now, let's just simulate the completion
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, profileCompletion: 100 }),
      });
      if (res.ok) {
        router.push("/dashboard");
      } else {
        // Fallback redirect
        router.push("/dashboard");
      }
    } catch (e) {
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 p-6 flex flex-col items-center">
      <div className="max-w-3xl w-full bg-slate-900 rounded-2xl border border-slate-800 p-8 shadow-2xl mt-12">
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-800">
          <div className="flex items-center">
            <Brain className="h-8 w-8 text-indigo-500 mr-3" />
            <h1 className="text-2xl font-bold">Digital Twin Setup</h1>
          </div>
          <div className="text-sm font-medium text-slate-400">Step {step} of 7</div>
        </div>

        <div className="min-h-[300px]">
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
              <input type="date" className="w-full bg-slate-950 border border-slate-800 rounded p-3 text-white" placeholder="Date of Birth" value={formData.dob} onChange={(e) => setFormData({ ...formData, dob: e.target.value })} />
              <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded p-3 text-white" placeholder="Location" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-xl font-semibold mb-4">Academic Details</h2>
              <input type="number" step="0.01" className="w-full bg-slate-950 border border-slate-800 rounded p-3 text-white" placeholder="CGPA" value={formData.cgpa} onChange={(e) => setFormData({ ...formData, cgpa: e.target.value })} />
              <input type="number" className="w-full bg-slate-950 border border-slate-800 rounded p-3 text-white" placeholder="Current Semester" value={formData.semester} onChange={(e) => setFormData({ ...formData, semester: e.target.value })} />
            </div>
          )}
          {step === 3 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-xl font-semibold mb-4">Skills</h2>
              <p className="text-slate-400">Select your key skills</p>
              <div className="flex flex-wrap gap-2">
                {["React", "Node.js", "MongoDB", "Python", "TypeScript", "Java", "C++"].map((skill) => (
                  <button
                    key={skill}
                    onClick={() => {
                      if (formData.skills.includes(skill)) {
                        setFormData({ ...formData, skills: formData.skills.filter((s) => s !== skill) });
                      } else {
                        setFormData({ ...formData, skills: [...formData.skills, skill] });
                      }
                    }}
                    className={`px-4 py-2 rounded-full border ${formData.skills.includes(skill) ? "bg-indigo-600 border-indigo-500 text-white" : "bg-slate-950 border-slate-700 text-slate-300 hover:border-indigo-500"}`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          )}
          {step === 4 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-xl font-semibold mb-4">Projects</h2>
              <p className="text-slate-400">You can add projects later from your dashboard.</p>
              <div className="p-4 bg-slate-950 border border-slate-800 rounded text-center text-slate-500">No projects added yet</div>
            </div>
          )}
          {step === 5 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-xl font-semibold mb-4">Certifications</h2>
              <p className="text-slate-400">You can add certifications later from your dashboard.</p>
            </div>
          )}
          {step === 6 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-xl font-semibold mb-4">Achievements</h2>
              <p className="text-slate-400">You can add achievements later from your dashboard.</p>
            </div>
          )}
          {step === 7 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-xl font-semibold mb-4">Career Goal</h2>
              <select 
                className="w-full bg-slate-950 border border-slate-800 rounded p-3 text-white"
                value={formData.careerGoal}
                onChange={(e) => setFormData({ ...formData, careerGoal: e.target.value })}
              >
                <option value="">Select Target Career</option>
                <option value="Full Stack Developer">Full Stack Developer</option>
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Data Scientist">Data Scientist</option>
                <option value="AI/ML Engineer">AI/ML Engineer</option>
              </select>
            </div>
          )}
        </div>

        <div className="flex justify-between mt-8 pt-6 border-t border-slate-800">
          <Button variant="outline" onClick={handlePrev} disabled={step === 1} className="bg-slate-950 text-white border-slate-700 hover:bg-slate-800">
            <ChevronLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          {step < 7 ? (
            <Button onClick={handleNext} className="bg-indigo-600 hover:bg-indigo-700 text-white">
              Next Step <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={handleComplete} disabled={loading} className="bg-emerald-600 hover:bg-emerald-700 text-white">
              {loading ? "Completing..." : "Complete Setup"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
