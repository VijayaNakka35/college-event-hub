import React from 'react';
import { Calendar, Heart, Shield, Sparkles, Mail, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
                <Calendar className="w-5 h-5" />
              </div>
              <span className="text-lg font-bold text-white">
                College Event <span className="text-indigo-400">Hub</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering students to discover, participate, and host inter-college technical, cultural, and sports festivals seamlessly.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#events" className="hover:text-indigo-400 transition-colors">Explore Events</a></li>
              <li><a href="#categories" className="hover:text-indigo-400 transition-colors">Categories</a></li>
              <li><a href="#colleges" className="hover:text-indigo-400 transition-colors">Partner Colleges</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Host an Event</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Event Types</h4>
            <ul className="space-y-2.5 text-xs">
              <li><span className="hover:text-indigo-400 cursor-pointer">Technical Hackathons</span></li>
              <li><span className="hover:text-indigo-400 cursor-pointer">Cultural Fests</span></li>
              <li><span className="hover:text-indigo-400 cursor-pointer">Inter-College Sports</span></li>
              <li><span className="hover:text-indigo-400 cursor-pointer">Design & Coding Workshops</span></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Stay Updated</h4>
            <p className="text-xs text-slate-400">Get notified about upcoming fests and early-bird registrations.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="College email..."
                className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              />
              <button className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-colors">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} College Event Hub. Built for Students & Innovators.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-400">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400">Terms of Service</a>
            <a href="#" className="hover:text-slate-400">Code of Conduct</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
