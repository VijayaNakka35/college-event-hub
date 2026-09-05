import React, { useState } from 'react';
import EventCard from './EventCard';
import { eventCategories } from '../data/mockEvents';
import { Filter, Search, Sparkles, AlertCircle } from 'lucide-react';

export default function EventsGrid({ events, searchQuery, registeredEvents = {}, onSelectEvent }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter logic
  const filteredEvents = events.filter((event) => {
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      event.title.toLowerCase().includes(query) ||
      event.college.toLowerCase().includes(query) ||
      event.description.toLowerCase().includes(query) ||
      event.venue.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="events" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header & Category Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 font-semibold text-xs tracking-wider uppercase mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Featured Schedule</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Upcoming College Fests & Events
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Filter by category or search your university's top events.
          </p>
        </div>

        {/* Category Pills */}
        <div id="categories" className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {eventCategories.map((category) => {
            const count = category === 'All' 
              ? events.length 
              : events.filter(e => e.category === category).length;

            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-2 border ${
                  isActive
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/25'
                    : 'bg-slate-900/90 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <span>{category}</span>
                <span className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                  isActive ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid Display */}
      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              isRegistered={Boolean(registeredEvents[event.id])}
              onSelectEvent={onSelectEvent}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="py-20 text-center bg-slate-900/40 border border-slate-800/80 rounded-3xl p-8">
          <div className="w-16 h-16 bg-slate-800/80 text-slate-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-indigo-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No Events Found</h3>
          <p className="text-slate-400 text-sm max-w-md mx-auto mb-6">
            We couldn't find any events matching your current search "{searchQuery}" or filter category.
          </p>
          <button
            onClick={() => { setSelectedCategory('All'); }}
            className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-500 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}

    </section>
  );
}
