import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, CheckCircle2, QrCode, Search, Shield, Users, Calendar, Trophy, MapPin, Tag, RefreshCw, X, Sparkles, Filter } from 'lucide-react';

export default function AdminPanel({ events, onAddEvent, onEditEvent, onDeleteEvent, onOpenScanner }) {
  const [activeTab, setActiveTab] = useState('events'); // 'events' | 'registrations' | 'attendance'
  const [searchQuery, setSearchQuery] = useState('');
  const [filterEventId, setFilterEventId] = useState('All');
  
  // Registration and Check-in state loaded from localStorage
  const [registrations, setRegistrations] = useState([]);
  const [checkins, setCheckins] = useState({});

  // Event Form Modal state
  const [formOpen, setFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    college: '',
    category: 'Technical',
    date: '',
    time: '',
    venue: '',
    description: '',
    image: '',
    prizePool: '',
    tag: ''
  });

  const loadAdminData = () => {
    try {
      const storedRegs = localStorage.getItem('ceh_registrations');
      const regMap = storedRegs ? JSON.parse(storedRegs) : {};
      setRegistrations(Object.values(regMap));

      const storedCheckins = localStorage.getItem('ceh_checkins');
      const checkinMap = storedCheckins ? JSON.parse(storedCheckins) : {};
      setCheckins(checkinMap);
    } catch (err) {
      console.error('Error loading admin data:', err);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, [events]);

  const handleOpenForm = (eventToEdit = null) => {
    if (eventToEdit) {
      setEditingEvent(eventToEdit);
      setFormData({
        title: eventToEdit.title || '',
        college: eventToEdit.college || '',
        category: eventToEdit.category || 'Technical',
        date: eventToEdit.date || '',
        time: eventToEdit.time || '',
        venue: eventToEdit.venue || '',
        description: eventToEdit.description || '',
        image: eventToEdit.image || '',
        prizePool: eventToEdit.prizePool || '',
        tag: eventToEdit.tag || ''
      });
    } else {
      setEditingEvent(null);
      setFormData({
        title: '',
        college: '',
        category: 'Technical',
        date: 'Apr 20, 2026',
        time: '10:00 AM IST',
        venue: 'Main Campus Hall',
        description: '',
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
        prizePool: '₹50,000',
        tag: 'New'
      });
    }
    setFormOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (editingEvent) {
      onEditEvent({ ...editingEvent, ...formData });
    } else {
      const newEvent = {
        id: `custom-evt-${Date.now()}`,
        ...formData,
        attendeeCount: 0,
        isCustom: true
      };
      onAddEvent(newEvent);
    }
    setFormOpen(false);
  };

  const handleToggleCheckinManual = (reg) => {
    try {
      const storedRegs = localStorage.getItem('ceh_registrations');
      const regs = storedRegs ? JSON.parse(storedRegs) : {};
      const storedCheckins = localStorage.getItem('ceh_checkins');
      const currentCheckins = storedCheckins ? JSON.parse(storedCheckins) : {};

      const isCheckedIn = Boolean(currentCheckins[reg.registrationId] || reg.checkedIn);

      if (isCheckedIn) {
        delete currentCheckins[reg.registrationId];
        if (regs[reg.eventId]) {
          regs[reg.eventId].checkedIn = false;
          delete regs[reg.eventId].checkInTime;
        }
      } else {
        const timestamp = new Date().toISOString();
        currentCheckins[reg.registrationId] = {
          ...reg,
          timestamp
        };
        if (regs[reg.eventId]) {
          regs[reg.eventId].checkedIn = true;
          regs[reg.eventId].checkInTime = timestamp;
        }
      }

      localStorage.setItem('ceh_checkins', JSON.stringify(currentCheckins));
      localStorage.setItem('ceh_registrations', JSON.stringify(regs));
      loadAdminData();
    } catch (err) {
      console.error('Error toggling manual checkin:', err);
    }
  };

  // Filtered registrations list
  const filteredRegistrations = registrations.filter((reg) => {
    const matchesEvent = filterEventId === 'All' || reg.eventId === filterEventId;
    const query = searchQuery.toLowerCase().trim();
    const matchesQuery = !query || 
      reg.teamName?.toLowerCase().includes(query) || 
      reg.registrationId?.toLowerCase().includes(query) ||
      reg.eventTitle?.toLowerCase().includes(query);
    return matchesEvent && matchesQuery;
  });

  const totalCheckedInCount = Object.keys(checkins).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 bg-slate-900/90 border border-slate-800 rounded-3xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xl">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            <Shield className="w-3.5 h-3.5" />
            <span>Administrator Portal</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Event Management & Control Hub
          </h1>
          <p className="text-slate-400 text-sm max-w-xl">
            Manage college events, view live registration rosters, monitor real-time QR attendance, and add new fests.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-3">
          <button
            onClick={onOpenScanner}
            className="px-4 py-2.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-sm"
          >
            <QrCode className="w-4 h-4" />
            <span>Launch Scanner</span>
          </button>

          <button
            onClick={() => handleOpenForm(null)}
            className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-600/30 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Event</span>
          </button>
        </div>
      </div>

      {/* Analytics Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">Total Live Events</span>
            <span className="text-2xl font-bold text-white">{events.length}</span>
          </div>
        </div>

        <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">Total Registrations</span>
            <span className="text-2xl font-bold text-white">{registrations.length}</span>
          </div>
        </div>

        <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">Verified QR Check-Ins</span>
            <span className="text-2xl font-bold text-emerald-400">{totalCheckedInCount}</span>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-slate-800 space-x-6 text-sm font-semibold">
        <button
          onClick={() => setActiveTab('events')}
          className={`pb-3 transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === 'events'
              ? 'border-indigo-500 text-white'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Events Directory ({events.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('registrations')}
          className={`pb-3 transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === 'registrations'
              ? 'border-indigo-500 text-white'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Registrations Roster ({registrations.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('attendance')}
          className={`pb-3 transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === 'attendance'
              ? 'border-indigo-500 text-white'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Attendance & Check-in Logs ({totalCheckedInCount})</span>
        </button>
      </div>

      {/* TAB 1: Events CRUD Management */}
      {activeTab === 'events' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((evt) => (
              <div key={evt.id} className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="relative h-36 w-full bg-slate-950">
                    <img src={evt.image} alt={evt.title} className="w-full h-full object-cover opacity-80" />
                    <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 backdrop-blur-md">
                      {evt.category}
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    <h4 className="text-base font-bold text-white line-clamp-1">{evt.title}</h4>
                    <p className="text-xs text-slate-400 line-clamp-2">{evt.description}</p>
                    <div className="pt-2 text-xs text-slate-300 space-y-1">
                      <p><strong className="text-slate-400">Date:</strong> {evt.date}</p>
                      <p><strong className="text-slate-400">Venue:</strong> {evt.venue}</p>
                      <p><strong className="text-slate-400">College:</strong> {evt.college}</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-slate-950/60 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-emerald-400 font-semibold">{evt.prizePool}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenForm(evt)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                      title="Edit Event"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeleteEvent(evt.id)}
                      className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 transition-colors"
                      title="Delete Event"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2 & 3: Registrations & Attendance Logs */}
      {(activeTab === 'registrations' || activeTab === 'attendance') && (
        <div className="space-y-4">
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-900/60 border border-slate-800 rounded-2xl">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search participant or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <select
                value={filterEventId}
                onChange={(e) => setFilterEventId(e.target.value)}
                className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="All">All Events</option>
                {events.map((e) => (
                  <option key={e.id} value={e.id}>{e.title}</option>
                ))}
              </select>

              <button
                onClick={loadAdminData}
                className="p-2 bg-slate-950 border border-slate-800 hover:bg-slate-800 rounded-xl text-slate-300"
                title="Refresh Table"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Roster Table */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                    <th className="py-3.5 px-4">Registration ID</th>
                    <th className="py-3.5 px-4">Participant / Team</th>
                    <th className="py-3.5 px-4">Event Name</th>
                    <th className="py-3.5 px-4">Team Size</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-200">
                  {filteredRegistrations.length > 0 ? (
                    filteredRegistrations
                      .filter((reg) => activeTab === 'registrations' || checkins[reg.registrationId] || reg.checkedIn)
                      .map((reg) => {
                        const isCheckedIn = Boolean(checkins[reg.registrationId] || reg.checkedIn);

                        return (
                          <tr key={reg.registrationId} className="hover:bg-slate-800/40 transition-colors">
                            <td className="py-3 px-4 font-mono font-bold text-indigo-400">{reg.registrationId}</td>
                            <td className="py-3 px-4 font-semibold text-white">{reg.teamName}</td>
                            <td className="py-3 px-4 truncate max-w-xs">{reg.eventTitle}</td>
                            <td className="py-3 px-4">{reg.memberCount}</td>
                            <td className="py-3 px-4">
                              {isCheckedIn ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                                  <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Checked In
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-800 text-slate-400 border border-slate-700">
                                  Registered
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-4 text-right">
                              <button
                                onClick={() => handleToggleCheckinManual(reg)}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                                  isCheckedIn
                                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                                    : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                                }`}
                              >
                                {isCheckedIn ? 'Undo Check-in' : 'Manual Check-in'}
                              </button>
                            </td>
                          </tr>
                        );
                      })
                  ) : (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-400">
                        No registration or check-in records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* CREATE / EDIT EVENT MODAL */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl my-8">
            <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/40">
              <h3 className="text-lg font-bold text-white">
                {editingEvent ? 'Edit Event Details' : 'Create New College Event'}
              </h3>
              <button onClick={() => setFormOpen(false)} className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Event Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hackathon 2026"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">College Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apex Tech"
                    value={formData.college}
                    onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="Technical">Technical</option>
                    <option value="Cultural">Cultural</option>
                    <option value="Sports">Sports</option>
                    <option value="Workshops">Workshops</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Date</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mar 15, 2026"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Time</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 10:00 AM IST"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Venue</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Main Auditorium"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Prize Pool</label>
                <input
                  type="text"
                  placeholder="e.g. ₹1,00,000"
                  value={formData.prizePool}
                  onChange={(e) => setFormData({ ...formData, prizePool: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Banner Image URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Description</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Event overview, rules, agenda..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="px-4 py-2 bg-slate-800 text-xs font-semibold text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white rounded-xl shadow-md shadow-indigo-600/30"
                >
                  {editingEvent ? 'Save Changes' : 'Create Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
