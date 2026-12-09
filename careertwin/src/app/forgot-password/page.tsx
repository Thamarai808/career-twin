"use client";

import { useState } from "react";
import Link from "next/link";
import { Brain, ArrowRight } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setMessage(data.error || "An error occurred while sending the email. Please try again.");
      } else {
        // We always show the same message regardless of whether the email exists
        // to prevent email enumeration attacks.
        setMessage("If an account exists for that email, a password reset link has been sent.");
      }
    } catch (e) {
      setMessage("A network error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-50 px-4">
      <div className="max-w-md w-full space-y-8 bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-2xl">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center justify-center">
            <Brain className="h-10 w-10 text-indigo-500 mr-2" />
            <span className="font-bold text-3xl tracking-tight text-white">CareerTwin</span>
          </Link>
          <h2 className="mt-6 text-3xl font-extrabold text-white">Reset Password</h2>
          <p className="mt-2 text-sm text-slate-400">Enter your email to receive a reset link</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {message && (
            <div className={`text-sm text-center p-3 rounded ${message.includes('If an account exists') ? 'text-emerald-400 bg-emerald-950/50' : 'text-rose-400 bg-rose-950/50'}`}>
              {message}
            </div>
          )}
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="sr-only">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setMessage("");
                }}
                className="appearance-none rounded-lg relative block w-full px-4 py-3 bg-slate-950 border border-slate-800 placeholder-slate-500 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Email address"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading || message.includes('If an account exists')}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Reset Link"}
              {!loading && !message.includes('If an account exists') && <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />}
            </button>
          </div>
        </form>
        <div className="text-center">
          <p className="text-sm text-slate-400">
            Remember your password?{" "}
            <Link href="/login" className="font-medium text-indigo-400 hover:text-indigo-300">
              Back to login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
