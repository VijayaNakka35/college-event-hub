import React from 'react';
import { Calendar, Clock, MapPin, Building, Users, Trophy, ChevronRight, Tag, CheckCircle2, QrCode } from 'lucide-react';

export default function EventCard({ event, isRegistered, onSelectEvent }) {
  const categoryColors = {
    Technical: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    Cultural: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    Sports: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    Workshops: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  };

  const categoryStyle = categoryColors[event.category] || 'bg-slate-800 text-slate-300 border-slate-700';

  return (
    <div className={`group relative bg-slate-900/80 border rounded-3xl overflow-hidden transition-all duration-300 flex flex-col justify-between ${
      isRegistered
        ? 'border-emerald-500/40 shadow-lg shadow-emerald-500/5'
        : 'border-slate-800 hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/10'
    }`}>
      
      <div>
        {/* Event Banner Image */}
        <div className="relative h-48 w-full overflow-hidden bg-slate-950">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

          {/* Category Tag & Registered Badge */}
          <div className="absolute top-3 left-3 flex items-center gap-2 flex-wrap">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-md ${categoryStyle}`}>
              {event.category}
            </span>
            {isRegistered ? (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 backdrop-blur-md flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                Registered
              </span>
            ) : (
              event.tag && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30 backdrop-blur-md flex items-center gap-1">
                  <Tag className="w-3 h-3" />
                  {event.tag}
                </span>
              )
            )}
          </div>

          {/* Attendee counter badge */}
          <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-slate-800 text-xs font-medium text-slate-300 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-indigo-400" />
            <span>{event.attendeeCount.toLocaleString()} Interested</span>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-4">
          
          {/* College Name */}
          <div className="flex items-center gap-2 text-xs font-medium text-indigo-400">
            <Building className="w-3.5 h-3.5" />
            <span className="truncate">{event.college}</span>
          </div>

          {/* Event Title */}
          <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors line-clamp-1">
            {event.title}
          </h3>

          {/* Short Description */}
          <p className="text-sm text-slate-400 line-clamp-2 leading-relaxed">
            {event.description}
          </p>

          {/* Details list */}
          <div className="space-y-2.5 pt-2 border-t border-slate-800/80 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-purple-400 flex-shrink-0" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-pink-400 flex-shrink-0" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span className="truncate">{event.venue}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer / CTA Actions */}
      <div className="p-6 pt-0 mt-2 flex items-center justify-between border-t border-slate-800/50 pt-4">
        <div className="flex flex-col">
          <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Prize Pool</span>
          <span className="text-sm font-bold text-emerald-400 flex items-center gap-1">
            <Trophy className="w-3.5 h-3.5" />
            {event.prizePool}
          </span>
        </div>

        <button
          onClick={() => onSelectEvent(event)}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold text-white active:scale-95 transition-all duration-200 flex items-center gap-1.5 shadow-md ${
            isRegistered
              ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/20'
              : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/20'
          }`}
        >
          {isRegistered ? (
            <>
              <QrCode className="w-3.5 h-3.5" />
              <span>View Pass</span>
            </>
          ) : (
            <>
              <span>Register</span>
              <ChevronRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

    </div>
  );
}
