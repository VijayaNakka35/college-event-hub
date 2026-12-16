import React, { useState } from 'react';
import { Calendar, Search, User, Menu, X, Sparkles, QrCode, Shield, Ticket, Award, Image as ImageIcon } from 'lucide-react';
import {signOut}from 'firebase/auth';
import{auth} from '../firebase';
export default function Navbar({
  activeView,
  onChangeView,
  onOpenAuth,
  onOpenAttendance,
  onSearchChange,
  searchQuery,
  registrationCount = 0,
  currentUser
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view) => {
    onChangeView(view);
    setMobileMenuOpen(false);
    if (view === 'explore') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div
            onClick={() => handleNavClick('explore')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-all duration-300">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Calendar className="w-6 h-6 text-indigo-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-200 bg-clip-text text-transparent">
                College Event <span className="text-indigo-400">Hub</span>
              </span>
              <div className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
                <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
                <span>Inter-College Network</span>
              </div>
            </div>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden lg:flex items-center flex-1 max-w-xs mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-900/90 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
          </div>

          {/* Desktop Navigation & Actions */}
          <div className="hidden md:flex items-center gap-3">
            <nav className="flex items-center gap-1.5 mr-1">
              <button
                onClick={() => handleNavClick('explore')}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeView === 'explore'
                    ? 'bg-slate-900 text-indigo-400 border border-slate-800'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Explore Events
              </button>

              <button
                onClick={() => handleNavClick('my-passes')}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  activeView === 'my-passes'
                    ? 'bg-slate-900 text-indigo-400 border border-slate-800'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Ticket className="w-3.5 h-3.5" />
                <span>My Passes</span>
                {registrationCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-indigo-600 text-white">
                    {registrationCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => handleNavClick('certificates')}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  activeView === 'certificates'
                    ? 'bg-slate-900 text-indigo-400 border border-slate-800'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                <span>Certificates</span>
              </button>

              <button
                onClick={() => handleNavClick('gallery')}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  activeView === 'gallery'
                    ? 'bg-slate-900 text-indigo-400 border border-slate-800'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Gallery</span>
              </button>

              <button
                onClick={() => handleNavClick('admin')}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  activeView === 'admin'
                    ? 'bg-slate-900 text-indigo-400 border border-slate-800'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Shield className="w-3.5 h-3.5 text-purple-400" />
                <span>Admin</span>
              </button>
            </nav>

            <div className="h-6 w-[1px] bg-slate-800" />

            <button
              onClick={onOpenAttendance}
              className="px-3.5 py-2 text-xs font-semibold text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
            >
              <QrCode className="w-4 h-4 text-indigo-400" />
              <span>Scan QR</span>
            </button>
              {currentUser ? (
  <div className="flex items-center gap-3">
    <div className="flex items-center gap-2 text-white">
      <User className="w-4 h-4 text-indigo-400" />
      <span className="text-xs font-medium">
        {currentUser.displayName || currentUser.email?.split('@')[0]}
      </span>
    </div>

    <button
      onClick={() => signOut(auth)}
      className="px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white transition-colors"
    >
      Logout
    </button>
  </div>
) : (
  <>
    <button
      onClick={() => onOpenAuth('login')}
      className="px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-1.5"
    >
      <User className="w-4 h-4 text-slate-400" />
      Log In
    </button>

    <button
      onClick={() => onOpenAuth('signup')}
      className="px-4 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 rounded-xl"
    >
      Sign Up
    </button>
  </>
)}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-800/80 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
            
            <nav className="flex flex-col space-y-2">
              <button 
                onClick={() => handleNavClick('explore')} 
                className="px-3 py-2 text-left text-sm font-medium text-slate-300 hover:bg-slate-900 rounded-lg"
              >
                Explore Events
              </button>
              <button 
                onClick={() => handleNavClick('my-passes')} 
                className="px-3 py-2 text-left text-sm font-medium text-slate-300 hover:bg-slate-900 rounded-lg flex items-center justify-between"
              >
                <span>My Registered Passes</span>
                {registrationCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-xs bg-indigo-600 text-white">
                    {registrationCount}
                  </span>
                )}
              </button>
              <button 
                onClick={() => handleNavClick('certificates')} 
                className="px-3 py-2 text-left text-sm font-medium text-slate-300 hover:bg-slate-900 rounded-lg"
              >
                Certificates
              </button>
              <button 
                onClick={() => handleNavClick('gallery')} 
                className="px-3 py-2 text-left text-sm font-medium text-slate-300 hover:bg-slate-900 rounded-lg"
              >
                Event Gallery
              </button>
              <button 
                onClick={() => handleNavClick('admin')} 
                className="px-3 py-2 text-left text-sm font-medium text-purple-300 hover:bg-slate-900 rounded-lg flex items-center gap-1.5"
              >
                <Shield className="w-4 h-4 text-purple-400" />
                <span>Admin Panel</span>
              </button>
            </nav>

            <div className="pt-2 flex flex-col gap-2 border-t border-slate-800">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenAttendance(); }}
                className="w-full py-2.5 text-center text-xs font-semibold text-indigo-300 bg-indigo-500/10 border border-indigo-500/30 rounded-xl flex items-center justify-center gap-2"
              >
                <QrCode className="w-4 h-4 text-indigo-400" />
                Scan QR / Attendance
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenAuth('login'); }}
                className="w-full py-2.5 text-center text-sm font-medium text-slate-200 bg-slate-900 rounded-xl border border-slate-800"
              >
                Log In
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenAuth('signup'); }}
                className="w-full py-2.5 text-center text-sm font-semibold text-white bg-indigo-600 rounded-xl shadow-md shadow-indigo-600/30"
              >
                Sign Up
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
