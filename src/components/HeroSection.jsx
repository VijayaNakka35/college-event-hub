import React from 'react';
import { Sparkles, Calendar, Trophy, Users, ArrowRight, Zap, Building2 } from 'lucide-react';

export default function HeroSection({ onExploreClick, onHostClick }) {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 border-b border-slate-800/60">
      
      {/* Background Decorative Gradients & Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/20 to-pink-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-950/70 border border-indigo-500/30 text-indigo-300 text-xs sm:text-sm font-semibold shadow-lg shadow-indigo-500/10">
            <Zap className="w-4 h-4 text-amber-400 fill-amber-400 animate-pulse" />
            <span>The #1 Inter-College Festival Platform</span>
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.15]">
            Discover & Win at{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              College Events
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-slate-400 leading-relaxed font-normal">
            Your single destination for college tech fests, hackathons, cultural nights, sports leagues, and skill workshops across premier institutions.
          </p>

          {/* Call to action buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onExploreClick}
              className="w-full sm:w-auto px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 rounded-2xl shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 group"
            >
              <span>Explore Live Events</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onHostClick}
              className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-indigo-500/50 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 backdrop-blur-md"
            >
              <Building2 className="w-5 h-5 text-indigo-400" />
              <span>Host Your College Event</span>
            </button>
          </div>

          {/* Trust stats grid */}
          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-slate-800/80 mt-12">
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm">
              <div className="flex items-center justify-center gap-2 text-indigo-400 mb-1">
                <Calendar className="w-5 h-5" />
                <span className="text-2xl sm:text-3xl font-extrabold text-white">50+</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 font-medium">Active Fests & Events</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm">
              <div className="flex items-center justify-center gap-2 text-purple-400 mb-1">
                <Building2 className="w-5 h-5" />
                <span className="text-2xl sm:text-3xl font-extrabold text-white">25+</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 font-medium">Top Colleges</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm">
              <div className="flex items-center justify-center gap-2 text-pink-400 mb-1">
                <Users className="w-5 h-5" />
                <span className="text-2xl sm:text-3xl font-extrabold text-white">10K+</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 font-medium">Students Joined</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm">
              <div className="flex items-center justify-center gap-2 text-emerald-400 mb-1">
                <Trophy className="w-5 h-5" />
                <span className="text-2xl sm:text-3xl font-extrabold text-white">₹10L+</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 font-medium">In Cash Prizes</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
