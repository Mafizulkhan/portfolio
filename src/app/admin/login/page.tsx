"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Lock, AlertCircle, ArrowRight, Home } from "lucide-react";
import Link from "next/link";

export default function AdminLogin() {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if already logged in
    const stored = localStorage.getItem("admin_passcode");
    if (stored === "admin123") {
      router.push("/admin");
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Add a tiny artificial delay to feel premium
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (passcode === "admin123") {
      localStorage.setItem("admin_passcode", passcode);
      router.push("/admin");
    } else {
      setError("Incorrect passcode. Access denied.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-950 circuit-bg">
      <div className="absolute inset-0 grid-overlay opacity-80 pointer-events-none z-0" />
      
      {/* Decorative Glow Elements */}
      <div className="absolute top-[30%] left-[20%] w-[300px] h-[300px] bg-accent-glow rounded-full blur-[90px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[30%] right-[20%] w-[350px] h-[350px] bg-primary-glow rounded-full blur-[100px] pointer-events-none animate-pulse" />

      <div className="max-w-md w-full px-4 relative z-10">
        
        {/* Home Button link */}
        <div className="mb-6 flex justify-start">
          <Link
            href="/"
            className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors text-sm font-semibold"
          >
            <Home size={16} />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Login Panel */}
        <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-white/5 shadow-2xl relative">
          <div className="text-center space-y-4">
            
            {/* Lock Icon */}
            <div className="mx-auto p-4 rounded-full bg-accent/10 border border-accent/20 text-accent w-fit animate-pulse">
              <Lock size={32} />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-white">
              Admin Portal
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm">
              Enter passcode to unlock portfolio control controls
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div className="space-y-2">
              <label htmlFor="passcode" className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Passcode
              </label>
              <input
                type="password"
                id="passcode"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                required
                className="w-full glass-input px-4 py-3 rounded-lg text-sm tracking-widest text-center"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <div className="flex items-center space-x-2 text-rose-400 bg-rose-500/10 border border-rose-500/20 p-3 rounded-lg text-xs">
                <AlertCircle size={16} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3.5 bg-gradient-to-r from-primary to-accent hover:brightness-110 text-white font-semibold rounded-lg shadow-lg hover:shadow-accent/20 transition-all duration-300 flex items-center justify-center space-x-2 border border-accent/20 cursor-pointer ${
                loading ? "opacity-75 cursor-wait" : ""
              }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Unlock Access</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>
        </div>

      </div>
    </main>
  );
}
