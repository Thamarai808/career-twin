"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Save, CheckCircle2, AlertCircle } from "lucide-react";
import Link from "next/link";

const QUESTIONS = [
  { id: "q1", text: "What is the primary purpose of a database index?", options: ["To sort data permanently", "To speed up data retrieval", "To compress data", "To enforce referential integrity"], answer: "To speed up data retrieval" },
  { id: "q2", text: "Which HTTP method is idempotent?", options: ["POST", "PUT", "PATCH", "None"], answer: "PUT" },
  { id: "q3", text: "What does SOLID stand for in object-oriented design?", options: ["Single, Open, Liskov, Interface, Dependency", "Simple, Object, Logical, Internal, Data", "Standard, Open, Linear, Internal, Direct", "None of the above"], answer: "Single, Open, Liskov, Interface, Dependency" },
  { id: "q4", text: "Which of the following is NOT a core component of Docker?", options: ["Image", "Container", "Pod", "Volume"], answer: "Pod" },
  { id: "q5", text: "In Git, what does 'git rebase' do?", options: ["Creates a new branch", "Merges two branches together with a merge commit", "Moves or combines a sequence of commits to a new base commit", "Deletes uncommitted changes"], answer: "Moves or combines a sequence of commits to a new base commit" }
];

export default function AssessmentPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [status, setStatus] = useState("PENDING");
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    fetchAssessmentState();
  }, []);

  const fetchAssessmentState = async () => {
    try {
      const res = await fetch("/api/assessment");
      const data = await res.json();
      if (res.ok) {
        setStatus(data.status || "PENDING");
        const loadedAnswers = data.answers || {};
        setAnswers(loadedAnswers);
        if (data.status === "COMPLETED") {
          setScore(data.score);
        } else {
          // Find first unanswered question to resume
          const firstUnanswered = QUESTIONS.findIndex(q => !loadedAnswers[q.id]);
          if (firstUnanswered !== -1) {
            setCurrentIndex(firstUnanswered);
          } else if (Object.keys(loadedAnswers).length === QUESTIONS.length) {
            setCurrentIndex(QUESTIONS.length - 1);
          }
        }
      } else {
        setError(data.error || "Failed to load assessment.");
      }
    } catch (e: any) {
      setError(e.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (questionId: string, option: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: option }));
  };

  const saveProgress = async () => {
    setSaving(true);
    try {
      await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "save", answers })
      });
    } catch (e) {
      console.error("Failed to save progress", e);
    } finally {
      setSaving(false);
    }
  };

  const handleNext = () => {
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      saveProgress();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    
    // Calculate Score
    let correct = 0;
    QUESTIONS.forEach(q => {
      if (answers[q.id] === q.answer) correct++;
    });
    const calculatedScore = Math.round((correct / QUESTIONS.length) * 100);

    try {
      const res = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "submit", answers, score: calculatedScore })
      });
      if (res.ok) {
        setStatus("COMPLETED");
        setScore(calculatedScore);
      } else {
        setError("Failed to submit assessment.");
      }
    } catch (e: any) {
      setError("An error occurred while submitting.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center text-slate-400">
        Loading Assessment...
      </div>
    );
  }

  if (status === "COMPLETED") {
    return (
      <div className="max-w-3xl mx-auto py-12 text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full mb-4 shadow-[0_0_15px_rgba(52,211,153,0.3)]">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-3xl font-bold text-white">Assessment Complete!</h1>
        <p className="text-slate-400 text-lg">You scored {score}% on your technical evaluation.</p>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm mx-auto max-w-md mt-6">
          <p className="text-sm text-slate-300">
            Your Digital Twin has been updated with these results. Your Career Readiness score has increased!
          </p>
        </div>
        <div className="pt-8">
          <Link href="/dashboard" className="inline-flex items-center px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const currentQ = QUESTIONS[currentIndex];

  return (
    <div className="max-w-3xl mx-auto pb-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Technical Assessment</h1>
          <p className="text-slate-400 text-sm">Question {currentIndex + 1} of {QUESTIONS.length}</p>
        </div>
        <div className="flex items-center gap-2">
          {saving && <span className="text-xs text-indigo-400 flex items-center"><div className="w-3 h-3 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin mr-1.5"></div> Saving...</span>}
        </div>
      </div>

      <div className="w-full bg-slate-800 rounded-full h-2 mb-8">
        <div className="bg-indigo-500 h-2 rounded-full transition-all duration-300" style={{ width: `${((currentIndex) / QUESTIONS.length) * 100}%` }}></div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-rose-950/50 border border-rose-900/50 text-rose-400 rounded-lg flex items-start">
          <AlertCircle className="w-5 h-5 mr-3 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 shadow-sm mb-8">
        <h2 className="text-xl font-medium text-white mb-6 leading-relaxed">{currentQ.text}</h2>
        <div className="space-y-3">
          {currentQ.options.map((opt, i) => (
            <label 
              key={i} 
              className={`flex items-center p-4 rounded-lg border cursor-pointer transition-colors ${answers[currentQ.id] === opt ? 'bg-indigo-600/20 border-indigo-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'}`}
            >
              <input 
                type="radio" 
                name={currentQ.id} 
                value={opt} 
                checked={answers[currentQ.id] === opt}
                onChange={() => handleSelect(currentQ.id, opt)}
                className="w-4 h-4 text-indigo-600 border-slate-600 focus:ring-indigo-600 bg-slate-900 shrink-0 mr-4"
              />
              <span className="text-sm font-medium">{opt}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button 
          onClick={handlePrev} 
          disabled={currentIndex === 0 || submitting}
          className="flex items-center px-4 py-2 border border-slate-700 text-slate-300 rounded-lg font-medium text-sm hover:bg-slate-800 disabled:opacity-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </button>

        {currentIndex === QUESTIONS.length - 1 ? (
          <button 
            onClick={handleSubmit} 
            disabled={!answers[currentQ.id] || submitting}
            className="flex items-center px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium text-sm transition-colors disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit Assessment"} <CheckCircle2 className="w-4 h-4 ml-2" />
          </button>
        ) : (
          <button 
            onClick={handleNext} 
            disabled={!answers[currentQ.id] || submitting}
            className="flex items-center px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium text-sm transition-colors disabled:opacity-50"
          >
            Next <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        )}
      </div>
    </div>
  );
}
