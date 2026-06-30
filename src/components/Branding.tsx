import React from "react";
import { Sparkles, Heart, Activity } from "lucide-react";

export function NutriCheckLogo({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`} id="nutri-check-logo">
      {/* Outer rotating/pulsing background gradient circle */}
      <div className="absolute inset-0 animate-pulse rounded-full bg-gradient-to-tr from-emerald-400 via-mint-300 to-sky-400 opacity-20 blur-[6px]"></div>
      <div className="absolute inset-1 rounded-full bg-gradient-to-br from-emerald-500 via-teal-400 to-sky-500 p-[2px] shadow-sm">
        <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
          <svg
            viewBox="0 0 100 100"
            className="h-5/6 w-5/6 text-emerald-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Apple Outline merged with Healthy Leaf at Top Right */}
            <path d="M50,85 C25,85 20,62 20,48 C20,32 32,22 46,22 C50,22 53,24 55,26 C57,24 60,22 64,22 C78,22 90,32 90,48 C90,62 85,85 50,85 Z" fill="url(#apple-grad)" strokeWidth="1" opacity="0.15" />
            
            {/* Heart symbol centered inside the apple */}
            <path d="M50,40 C43,30 31,34 31,44 C31,54 50,66 50,66 C50,66 69,54 69,44 C69,34 57,30 50,40 Z" stroke="currentColor" strokeWidth="3" />
            
            {/* Leaf at top right corner of Apple stem */}
            <path d="M50,22 C50,14 56,10 65,10 C62,15 56,18 50,22 Z" fill="currentColor" />

            {/* Apple stem */}
            <path d="M50,22 C48,17 50,14 52,12" stroke="currentColor" strokeWidth="4" />

            {/* Micro Human Figure representation */}
            <circle cx="50" cy="46" r="3" fill="currentColor" />
            <path d="M44,57 C44,53 47,51 50,51 C53,51 56,53 56,57" stroke="currentColor" strokeWidth="2.5" />
            
            <defs>
              <linearGradient id="apple-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#0ea5e9" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      
      {/* Floating Sparkle / AI Star */}
      <div className="absolute top-0 right-0 animate-bounce text-sky-400">
        <Sparkles className="h-4 w-4 fill-sky-400" />
      </div>
    </div>
  );
}

export function TrustBanner() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 py-4 px-6 rounded-2xl bg-white/70 backdrop-blur-md border border-emerald-500/10 shadow-sm" id="trust-banner">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Activity className="h-4 w-4 animate-pulse" />
        </div>
        <span className="text-xs font-semibold text-gray-700">WHO Standards Compliant</span>
      </div>
      <div className="h-4 w-px bg-gray-200 hidden md:block"></div>
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-50 text-sky-600">
          <Heart className="h-4 w-4" />
        </div>
        <span className="text-xs font-semibold text-gray-700">Aesthetic Luxury Fitness</span>
      </div>
      <div className="h-4 w-px bg-gray-200 hidden md:block"></div>
      <div className="flex items-center gap-2 text-xs font-semibold text-gray-700">
        <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
        <span>Secure & Offline Compliant</span>
      </div>
    </div>
  );
}
