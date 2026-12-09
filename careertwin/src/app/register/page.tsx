"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Brain, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    if (data.password !== data.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        router.push("/login?registered=true");
      } else {
        const result = await res.json();
        setError(result.error || "Registration failed");
      }
    } catch (err: any) {
      setError("An unexpected error occurred");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-50 px-4 py-12">
      <div className="max-w-md w-full space-y-8 bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-2xl">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center justify-center">
            <Brain className="h-10 w-10 text-indigo-500 mr-2" />
            <span className="font-bold text-3xl tracking-tight text-white">CareerTwin</span>
          </Link>
          <h2 className="mt-6 text-3xl font-extrabold text-white">Start Your Journey</h2>
          <p className="mt-2 text-sm text-slate-400">Create your AI-powered Digital Twin</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && <div className="text-red-400 text-sm text-center bg-red-950/50 p-2 rounded">{error}</div>}
          <div className="space-y-4">
            <input name="name" type="text" required className="appearance-none rounded-lg relative block w-full px-4 py-3 bg-slate-950 border border-slate-800 placeholder-slate-500 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" placeholder="Full Name" />
            <input name="email" type="email" required className="appearance-none rounded-lg relative block w-full px-4 py-3 bg-slate-950 border border-slate-800 placeholder-slate-500 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" placeholder="Email address" />
            <div className="grid grid-cols-2 gap-4">
              <input name="password" type="password" required minLength={8} className="appearance-none rounded-lg relative block w-full px-4 py-3 bg-slate-950 border border-slate-800 placeholder-slate-500 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" placeholder="Password" />
              <input name="confirmPassword" type="password" required className="appearance-none rounded-lg relative block w-full px-4 py-3 bg-slate-950 border border-slate-800 placeholder-slate-500 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" placeholder="Confirm Password" />
            </div>
            <input name="college" type="text" required className="appearance-none rounded-lg relative block w-full px-4 py-3 bg-slate-950 border border-slate-800 placeholder-slate-500 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" placeholder="College / University" />
            <div className="grid grid-cols-2 gap-4">
              <input name="degree" type="text" required className="appearance-none rounded-lg relative block w-full px-4 py-3 bg-slate-950 border border-slate-800 placeholder-slate-500 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" placeholder="Degree (e.g. B.Tech)" />
              <input name="graduationYear" type="number" required min="2000" max="2050" className="appearance-none rounded-lg relative block w-full px-4 py-3 bg-slate-950 border border-slate-800 placeholder-slate-500 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" placeholder="Graduation Year" />
            </div>
          </div>

          <div>
            <button type="submit" disabled={loading} className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50">
              {loading ? "Creating..." : "Create Account"}
              {!loading && <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />}
            </button>
          </div>
        </form>
        <div className="text-center">
          <p className="text-sm text-slate-400">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-indigo-400 hover:text-indigo-300">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
