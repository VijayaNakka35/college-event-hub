import React, { useState } from 'react';
import { Image as ImageIcon, Heart, Sparkles, X, MapPin, Calendar, Building, Eye } from 'lucide-react';

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePhoto, setActivePhoto] = useState(null);

  const galleryItems = [
    {
      id: 1,
      title: 'Grand Concert Night - Euphony 2026',
      college: 'St. Xavier University',
      category: 'Cultural',
      date: 'Mar 24, 2026',
      likes: 342,
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
      caption: 'Over 5,000 students grooving to live acoustic and EDM performances at the open-air theatre.'
    },
    {
      id: 2,
      title: 'Hackathon Midnight Coding Sprint',
      college: 'Apex Institute of Technology',
      category: 'Hackathons',
      date: 'Mar 16, 2026',
      likes: 512,
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
      caption: 'Teams working non-stop through the night to build AI solutions for sustainability.'
    },
    {
      id: 3,
      title: 'RoboQuest Arena Championship',
      college: 'Global Institute of Robotics',
      category: 'Robotics',
      date: 'Apr 25, 2026',
      likes: 289,
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
      caption: 'Autonomous robots battling for victory in the custom obstacle arena.'
    },
    {
      id: 4,
      title: 'Inter-College Football Finals',
      college: 'City Sports Academy',
      category: 'Sports',
      date: 'Apr 12, 2026',
      likes: 420,
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
      caption: 'Thrilling extra-time victory in the Titanium Arena inter-state football championship.'
    },
    {
      id: 5,
      title: 'Figma UI/UX Design Sprint Workshop',
      college: 'National School of Design',
      category: 'Workshops',
      date: 'Apr 18, 2026',
      likes: 195,
      image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80',
      caption: 'Hands-on design critique and prototype showcase with industry mentors.'
    },
    {
      id: 6,
      title: 'Choreography & Dance Face-Off',
      college: 'St. Xavier University',
      category: 'Cultural',
      date: 'Mar 23, 2026',
      likes: 670,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      caption: 'High-energy hip-hop and classical fusion group dance competitions.'
    }
  ];

  const categories = ['All', 'Hackathons', 'Cultural', 'Sports', 'Workshops', 'Robotics'];

  const filteredItems = selectedCategory === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 font-semibold text-xs tracking-wider uppercase mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Event Highlights & Memories</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Inter-College Event Gallery
          </h1>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Moments captured from hackathons, cultural night fests, and sports meets.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                selectedCategory === cat
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/25'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setActivePhoto(item)}
            className="group relative bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden cursor-pointer hover:border-indigo-500/50 hover:shadow-2xl transition-all duration-300"
          >
            <div className="relative h-64 w-full bg-slate-950 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

              <div className="absolute top-3 left-3">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 backdrop-blur-md">
                  {item.category}
                </span>
              </div>

              <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-950/80 border border-slate-800 backdrop-blur-md text-xs font-semibold text-rose-400 flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                <span>{item.likes}</span>
              </div>

              <div className="absolute bottom-3 left-4 right-4 text-white space-y-1">
                <h3 className="text-base font-bold line-clamp-1 group-hover:text-indigo-300 transition-colors">
                  {item.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span className="truncate">{item.college}</span>
                  <span className="text-slate-400">{item.date}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activePhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
          <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-slate-950/80 text-white border border-slate-800 hover:bg-slate-800 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="max-h-[70vh] bg-slate-950 flex items-center justify-center overflow-hidden">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-full h-full object-contain max-h-[70vh]"
              />
            </div>

            <div className="p-6 space-y-3 bg-slate-900">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {activePhoto.category}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-purple-400" />
                  {activePhoto.date}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-white leading-tight">
                {activePhoto.title}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {activePhoto.caption}
              </p>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-indigo-400 font-medium">
                  <Building className="w-4 h-4" />
                  {activePhoto.college}
                </span>
                <span className="flex items-center gap-1 text-rose-400 font-semibold">
                  <Heart className="w-4 h-4 fill-rose-500" />
                  {activePhoto.likes} Likes
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
