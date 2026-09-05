import React, { useState, useEffect } from 'react';
import { Ticket, QrCode, CheckCircle2, Calendar, MapPin, Building, Award, Sparkles, ChevronRight, ArrowRight } from 'lucide-react';

export default function UserRegistrations({ events, onSelectEvent, onOpenCertificates, onExploreClick }) {
  const [registrations, setRegistrations] = useState([]);
  const [checkins, setCheckins] = useState({});

  useEffect(() => {
    try {
      const storedRegs = localStorage.getItem('ceh_registrations');
      const regMap = storedRegs ? JSON.parse(storedRegs) : {};
      setRegistrations(Object.values(regMap));

      const storedCheckins = localStorage.getItem('ceh_checkins');
      const checkinMap = storedCheckins ? JSON.parse(storedCheckins) : {};
      setCheckins(checkinMap);
    } catch (err) {
      console.error('Error reading user registrations:', err);
    }
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 bg-slate-900/90 border border-slate-800 rounded-3xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            <Ticket className="w-3.5 h-3.5" />
            <span>My Passports & History</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            My Registered Event Passes
          </h1>
          <p className="text-slate-400 text-sm max-w-xl">
            Access your QR entry passes, registration IDs, team info, and event completion certificates anytime.
          </p>
        </div>

        <button
          onClick={onExploreClick}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-600/20 flex items-center gap-2 self-start md:self-auto"
        >
          <span>Explore More Events</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Registrations List Grid */}
      {registrations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {registrations.map((reg) => {
            const matchingEvent = events.find((e) => e.id === reg.eventId) || {
              id: reg.eventId,
              title: reg.eventTitle,
              image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
              college: 'College Event',
              date: 'Event Scheduled',
              venue: 'Campus Venue'
            };

            const isCheckedIn = Boolean(checkins[reg.registrationId] || reg.checkedIn);

            return (
              <div
                key={reg.registrationId}
                className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-xl hover:border-indigo-500/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 w-full bg-slate-950">
                    <img
                      src={matchingEvent.image}
                      alt={reg.eventTitle}
                      className="w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 backdrop-blur-md">
                        {reg.registrationId}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3">
                      {isCheckedIn ? (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 backdrop-blur-md flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          Checked In
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-950/80 text-slate-300 border border-slate-800 backdrop-blur-md">
                          Confirmed Pass
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-medium">
                      <Building className="w-3.5 h-3.5" />
                      <span>{matchingEvent.college}</span>
                    </div>

                    <h3 className="text-lg font-bold text-white leading-snug line-clamp-1">
                      {reg.eventTitle}
                    </h3>

                    <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl space-y-1.5 text-xs">
                      <div className="flex justify-between text-slate-300">
                        <span className="text-slate-500">Participant / Team:</span>
                        <strong className="text-white">{reg.teamName}</strong>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span className="text-slate-500">Team Size:</span>
                        <span className="text-slate-200">{reg.memberCount} Participant(s)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-2">
                  <button
                    onClick={() => onSelectEvent(matchingEvent)}
                    className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>View QR Pass</span>
                  </button>

                  {isCheckedIn && (
                    <button
                      onClick={() => onOpenCertificates?.(reg)}
                      className="w-full py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Award className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Get Certificate</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="py-20 text-center bg-slate-900/40 border border-slate-800/80 rounded-3xl p-8 space-y-4 max-w-lg mx-auto">
          <div className="w-16 h-16 bg-slate-800/80 text-slate-400 rounded-2xl flex items-center justify-center mx-auto">
            <Ticket className="w-8 h-8 text-indigo-400" />
          </div>
          <h3 className="text-xl font-bold text-white">No Event Passes Found</h3>
          <p className="text-slate-400 text-sm">
            You haven't registered for any events yet. Explore upcoming hackathons, sports meets, and cultural fests to get your passes!
          </p>
          <button
            onClick={onExploreClick}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/30"
          >
            Explore Events Now
          </button>
        </div>
      )}

    </div>
  );
}
