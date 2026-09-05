import React, { useState, useEffect, useRef } from 'react';
import { X, Calendar, Clock, MapPin, Building, Trophy, Users, CheckCircle2, Share2, Sparkles, Download, QrCode } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';

export default function EventDetailModal({ event, onClose, onRegisterSuccess }) {
  const [registered, setRegistered] = useState(false);
  const [teamName, setTeamName] = useState('');
  const [memberCount, setMemberCount] = useState('1');
  const [registrationDetails, setRegistrationDetails] = useState(null);
  const qrCanvasRef = useRef(null);

  useEffect(() => {
    if (!event) return;

    try {
      const stored = localStorage.getItem('ceh_registrations');
      if (stored) {
        const registrations = JSON.parse(stored);
        const existing = registrations[event.id];
        if (existing) {
          setRegistered(true);
          setRegistrationDetails(existing);
          setTeamName(existing.teamName || '');
          setMemberCount(existing.memberCount || '1');
          return;
        }
      }
    } catch (err) {
      console.error('Error loading registration from localStorage:', err);
    }

    setRegistered(false);
    setRegistrationDetails(null);
    setTeamName('');
    setMemberCount('1');
  }, [event]);

  if (!event) return null;

  const handleRegister = (e) => {
    e.preventDefault();

    const newRegId = `REG-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    const newDetails = {
      registrationId: newRegId,
      eventId: event.id,
      eventTitle: event.title,
      teamName: teamName || 'Solo Participant',
      memberCount: memberCount,
      timestamp: new Date().toISOString(),
    };

    try {
      const stored = localStorage.getItem('ceh_registrations');
      const registrations = stored ? JSON.parse(stored) : {};
      registrations[event.id] = newDetails;
      localStorage.setItem('ceh_registrations', JSON.stringify(registrations));
    } catch (err) {
      console.error('Error saving registration to localStorage:', err);
    }

    setRegistrationDetails(newDetails);
    setRegistered(true);
    if (onRegisterSuccess) {
      onRegisterSuccess(newDetails);
    }
  };

  const handleDownloadQR = () => {
    const canvas = qrCanvasRef.current || document.getElementById(`qr-canvas-${event.id}`);
    if (!canvas) return;

    const pngUrl = canvas.toDataURL('image/png');
    const downloadLink = document.createElement('a');
    downloadLink.href = pngUrl;
    downloadLink.download = `QR_${event.title.replace(/[^a-zA-Z0-9]/g, '_')}_${registrationDetails?.registrationId || 'pass'}.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl my-8">
        
        {/* Banner header image */}
        <div className="relative h-64 w-full bg-slate-950">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-slate-950/80 hover:bg-slate-900 text-white border border-slate-800 transition-colors backdrop-blur-md"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 backdrop-blur-md mb-2 inline-block">
              {event.category}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              {event.title}
            </h2>
          </div>
        </div>

        {/* Body content */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Key attributes bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-slate-950/60 border border-slate-800 rounded-2xl text-xs">
            <div className="space-y-1">
              <span className="text-slate-500 flex items-center gap-1">
                <Building className="w-3.5 h-3.5 text-indigo-400" /> College
              </span>
              <p className="font-semibold text-slate-200 truncate">{event.college}</p>
            </div>

            <div className="space-y-1">
              <span className="text-slate-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-purple-400" /> Date
              </span>
              <p className="font-semibold text-slate-200">{event.date}</p>
            </div>

            <div className="space-y-1">
              <span className="text-slate-500 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Venue
              </span>
              <p className="font-semibold text-slate-200 truncate">{event.venue}</p>
            </div>

            <div className="space-y-1">
              <span className="text-slate-500 flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5 text-amber-400" /> Prize Pool
              </span>
              <p className="font-semibold text-emerald-400">{event.prizePool}</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-sm font-bold text-white mb-2">About the Event</h4>
            <p className="text-sm text-slate-400 leading-relaxed">{event.description}</p>
          </div>

          {/* Registration form / Status */}
          {registered && registrationDetails ? (
            <div className="p-6 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-center space-y-5">
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                <h3 className="text-xl font-bold text-white">Registration Confirmed!</h3>
              </div>
              
              <p className="text-xs text-emerald-200/90 leading-relaxed max-w-md mx-auto">
                You've successfully registered for <strong>{event.title}</strong>. A confirmation slip and pass details have been sent to your email.
              </p>

              {/* QR Code Container */}
              <div className="p-5 bg-slate-950/80 border border-slate-800 rounded-2xl max-w-sm mx-auto space-y-4 shadow-xl">
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-slate-200">
                  <QrCode className="w-4 h-4 text-indigo-400" />
                  <span>Your Registration QR Code</span>
                </div>

                <div className="bg-white p-3.5 rounded-xl inline-block shadow-md">
                  <QRCodeCanvas
                    id={`qr-canvas-${event.id}`}
                    ref={qrCanvasRef}
                    value={JSON.stringify({
                      registrationId: registrationDetails.registrationId,
                      eventId: registrationDetails.eventId,
                      eventName: registrationDetails.eventTitle,
                      participantName: registrationDetails.teamName,
                      teamSize: registrationDetails.memberCount
                    })}
                    size={160}
                    bgColor="#ffffff"
                    fgColor="#000000"
                    level="H"
                    includeMargin={true}
                  />
                </div>

                <div className="space-y-1 text-xs">
                  <p className="font-mono text-indigo-400 font-semibold tracking-wider text-xs">
                    {registrationDetails.registrationId}
                  </p>
                  <p className="text-slate-400 text-xs">
                    Show this QR code at the event entry.
                  </p>

                  {registrationDetails.checkedIn && (
                    <div className="pt-1.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Checked In ({new Date(registrationDetails.checkInTime || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})</span>
                      </span>
                    </div>
                  )}

                  <div className="pt-2 text-xs text-slate-300 flex justify-center gap-4 border-t border-slate-800/80 mt-2">
                    <span>Name: <strong className="text-white">{registrationDetails.teamName}</strong></span>
                    <span>Size: <strong className="text-white">{registrationDetails.memberCount}</strong></span>
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    onClick={handleDownloadQR}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-600/20"
                  >
                    <Download className="w-4 h-4" />
                    Download QR
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-white rounded-xl transition-colors"
                >
                  Close & Return to Hub
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleRegister} className="pt-4 border-t border-slate-800 space-y-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                Quick Registration
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Team / Participant Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter team or your name"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Team Size</label>
                  <select
                    value={memberCount}
                    onChange={(e) => setMemberCount(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="1">Solo Participant</option>
                    <option value="2">2 Members</option>
                    <option value="4">4 Members</option>
                    <option value="5+">5+ Members</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Users className="w-4 h-4 text-indigo-400" />
                  <span>{event.attendeeCount} students currently attending</span>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/30"
                >
                  Confirm Registration
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}
