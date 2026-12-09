"use client";

import { useState, useEffect, useRef } from "react";
import { Settings, Save, Upload, AlertCircle, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function EditProfilePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const [formData, setFormData] = useState({
    fullName: "",
    location: "",
    bio: "",
    college: "",
    university: "",
    degree: "",
    department: "",
    graduationYear: "",
    cgpa: "",
    currentSemester: "",
    careerGoal: "",
    interests: "",
    skills: "",
  });

  const [extractedData, setExtractedData] = useState<any>(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch("/api/profile");
      const data = await res.json();
      if (res.ok && data.profile) {
        const p = data.profile;
        setFormData({
          fullName: p.personalInfo?.fullName || "",
          location: p.personalInfo?.location || "",
          bio: p.bio || "",
          college: p.education?.college || "",
          university: p.education?.university || "",
          degree: p.education?.degree || "",
          department: p.education?.department || "",
          graduationYear: p.education?.graduationYear?.toString() || "",
          cgpa: p.education?.cgpa?.toString() || "",
          currentSemester: p.education?.currentSemester?.toString() || "",
          careerGoal: p.careerGoal || "",
          interests: p.interests?.join(", ") || "",
          skills: "", // Skills typically come from a separate collection, but for basic mapping we can keep it here if supported
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });

    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to save profile");

      setMessage({ type: "success", text: "Profile updated successfully!" });
      setTimeout(() => setMessage({ type: "", text: "" }), 3000);
      router.refresh(); // Refresh dashboard data
    } catch (e: any) {
      setMessage({ type: "error", text: e.message || "An error occurred" });
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setMessage({ type: "error", text: "File size exceeds 5MB limit." });
      return;
    }

    setParsing(true);
    setMessage({ type: "", text: "" });

    const form = new FormData();
    form.append("resume", file);

    try {
      const res = await fetch("/api/ai/parse-resume", {
        method: "POST",
        body: form,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to parse resume");

      setExtractedData(data);
    } catch (e: any) {
      setMessage({ type: "error", text: e.message || "Could not read resume. Please try again." });
    } finally {
      setParsing(false);
      // Reset input
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const applyExtractedData = () => {
    if (!extractedData) return;

    setFormData((prev) => ({
      ...prev,
      fullName: extractedData.fullName || prev.fullName,
      location: extractedData.location || prev.location,
      college: extractedData.college || prev.college,
      degree: extractedData.degree || prev.degree,
      department: extractedData.department || prev.department,
      graduationYear: extractedData.graduationYear?.toString() || prev.graduationYear,
      cgpa: extractedData.cgpa?.toString() || prev.cgpa,
      bio: extractedData.bio || prev.bio,
      interests: extractedData.interests?.join(", ") || prev.interests,
      // If the backend supports parsing skills, you could merge them here
    }));
    setExtractedData(null);
    setMessage({ type: "success", text: "Resume data applied! Please review and save your changes." });
  };

  if (loading) {
    return <div className="flex items-center justify-center h-full text-slate-400">Loading profile...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto pb-10">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
            <Settings className="mr-3 text-indigo-400 h-8 w-8" />
            Edit Profile
          </h1>
          <p className="text-slate-400">Manage your personal information and education details.</p>
        </div>
        
        <div>
          <label htmlFor="autofill-resume" className="inline-flex cursor-pointer items-center px-4 py-2 bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 rounded-lg hover:bg-indigo-600/30 transition-colors">
            {parsing ? (
              <div className="w-5 h-5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin mr-2"></div>
            ) : (
              <Upload className="h-4 w-4 mr-2" />
            )}
            Autofill from Resume
          </label>
          <input
            ref={fileInputRef}
            type="file"
            id="autofill-resume"
            accept=".pdf"
            className="hidden"
            onChange={handleResumeUpload}
            disabled={parsing}
          />
        </div>
      </div>

      {message.text && (
        <div className={`mb-6 p-4 rounded-lg flex items-start ${message.type === 'error' ? 'bg-rose-950/50 text-rose-400 border border-rose-900/50' : 'bg-emerald-950/50 text-emerald-400 border border-emerald-900/50'}`}>
          {message.type === 'error' ? <AlertCircle className="h-5 w-5 mr-3 shrink-0" /> : <CheckCircle2 className="h-5 w-5 mr-3 shrink-0" />}
          <p>{message.text}</p>
        </div>
      )}

      {extractedData && (
        <div className="mb-8 bg-slate-900 border border-indigo-500/50 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-white mb-3">Extracted Data to Review</h3>
          <p className="text-slate-400 text-sm mb-4">We found the following information in your resume. Applying this will overwrite corresponding fields in your form.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            {Object.entries(extractedData).map(([key, value]) => {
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
          <div className="flex gap-3">
            <button onClick={applyExtractedData} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium">
              Accept & Apply
            </button>
            <button onClick={() => setExtractedData(null)} className="px-4 py-2 border border-slate-700 text-slate-300 hover:bg-slate-800 rounded-lg text-sm font-medium">
              Discard
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6 bg-slate-900 p-6 sm:p-8 rounded-xl border border-slate-800 shadow-sm">
        
        <div>
          <h3 className="text-lg font-medium text-white mb-4 border-b border-slate-800 pb-2">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Full Name</label>
              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Location</label>
              <input type="text" name="location" value={formData.location} onChange={handleChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-400 mb-1">Bio</label>
              <textarea name="bio" value={formData.bio} onChange={handleChange} rows={3} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-white mb-4 border-b border-slate-800 pb-2 mt-8">Education</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">College/Institution</label>
              <input type="text" name="college" value={formData.college} onChange={handleChange} required className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">University</label>
              <input type="text" name="university" value={formData.university} onChange={handleChange} required className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Degree</label>
              <input type="text" name="degree" value={formData.degree} onChange={handleChange} required className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" placeholder="e.g. B.Tech" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Department</label>
              <input type="text" name="department" value={formData.department} onChange={handleChange} required className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Graduation Year</label>
              <input type="number" name="graduationYear" value={formData.graduationYear} onChange={handleChange} required className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Current Semester (Optional)</label>
              <input type="number" name="currentSemester" value={formData.currentSemester} onChange={handleChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">CGPA</label>
              <input type="number" step="0.01" name="cgpa" value={formData.cgpa} onChange={handleChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-white mb-4 border-b border-slate-800 pb-2 mt-8">Career</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Target Career Goal</label>
              <input type="text" name="careerGoal" value={formData.careerGoal} onChange={handleChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" placeholder="e.g. Full Stack Developer" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Interests (Comma separated)</label>
              <input type="text" name="interests" value={formData.interests} onChange={handleChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" />
            </div>
          </div>
        </div>

        <div className="pt-6 flex justify-end">
          <button type="submit" disabled={saving} className="inline-flex items-center px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50">
            {saving ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
            ) : (
              <Save className="h-5 w-5 mr-2" />
            )}
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
