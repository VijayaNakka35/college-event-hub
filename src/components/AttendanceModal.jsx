import React, { useState, useEffect, useRef } from 'react';
import { X, QrCode, CheckCircle2, AlertTriangle, XCircle, Upload, Search, UserCheck, Sparkles, Clock, Building, Users } from 'lucide-react';
import jsQR from 'jsqr';

export default function AttendanceModal({ isOpen, onClose, onAttendanceUpdated }) {
  const [activeTab, setActiveTab] = useState('select'); // 'select' | 'upload' | 'manual'
  const [manualInput, setManualInput] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [registeredList, setRegisteredList] = useState([]);
  const [checkins, setCheckins] = useState({});
  const fileInputRef = useRef(null);

  // Load existing registrations and check-ins from localStorage
  const loadAttendanceData = () => {
    try {
      const storedRegs = localStorage.getItem('ceh_registrations');
      const regs = storedRegs ? JSON.parse(storedRegs) : {};
      const regArray = Object.values(regs);
      setRegisteredList(regArray);

      const storedCheckins = localStorage.getItem('ceh_checkins');
      const checkinMap = storedCheckins ? JSON.parse(storedCheckins) : {};
      setCheckins(checkinMap);
    } catch (err) {
      console.error('Error loading attendance data:', err);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadAttendanceData();
      setScanResult(null);
      setManualInput('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Process and validate QR string / Registration ID
  const validateAndCheckIn = (inputPayload) => {
    if (!inputPayload || !inputPayload.trim()) return;

    let targetRegId = inputPayload.trim();
    let parsedObj = null;

    // Try parsing as JSON if it's a full QR JSON string
    try {
      if (inputPayload.startsWith('{')) {
        parsedObj = JSON.parse(inputPayload);
        if (parsedObj.registrationId) {
          targetRegId = parsedObj.registrationId;
        }
      }
    } catch (e) {
      // Input is plain text registration ID
    }

    const storedRegs = localStorage.getItem('ceh_registrations');
    const regs = storedRegs ? JSON.parse(storedRegs) : {};

    // Find registration by registrationId or match object
    let match = Object.values(regs).find(
      (r) => r.registrationId === targetRegId || r.registrationId?.toLowerCase() === targetRegId.toLowerCase()
    );

    if (!match && parsedObj && parsedObj.eventId) {
      match = regs[parsedObj.eventId];
    }

    if (!match) {
      setScanResult({
        status: 'INVALID',
        message: `Invalid QR code or Registration ID "${targetRegId}". No matching registration found in database.`,
      });
      return;
    }

    const storedCheckins = localStorage.getItem('ceh_checkins');
    const currentCheckins = storedCheckins ? JSON.parse(storedCheckins) : {};
    const existingCheckin = currentCheckins[match.registrationId] || (match.checkedIn ? match : null);

    if (existingCheckin) {
      setScanResult({
        status: 'ALREADY_CHECKED_IN',
        registration: match,
        checkInTime: existingCheckin.timestamp || match.checkInTime || new Date().toISOString(),
        message: 'This participant has already checked in.',
      });
      return;
    }

    // Process new successful check-in
    const timestamp = new Date().toISOString();
    const checkinRecord = {
      registrationId: match.registrationId,
      eventId: match.eventId,
      eventTitle: match.eventTitle,
      teamName: match.teamName,
      memberCount: match.memberCount,
      timestamp,
    };

    currentCheckins[match.registrationId] = checkinRecord;
    localStorage.setItem('ceh_checkins', JSON.stringify(currentCheckins));

    // Also update registration object in ceh_registrations
    regs[match.eventId] = {
      ...match,
      checkedIn: true,
      checkInTime: timestamp,
    };
    localStorage.setItem('ceh_registrations', JSON.stringify(regs));

    loadAttendanceData();
    if (onAttendanceUpdated) {
      onAttendanceUpdated();
    }

    setScanResult({
      status: 'SUCCESS',
      registration: match,
      checkInTime: timestamp,
      message: 'Check-in successful! Pass verified.',
    });
  };

  // Handle uploaded QR image decoding using jsQR
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0, img.width, img.height);
        const imageData = ctx.getImageData(0, 0, img.width, img.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        if (code && code.data) {
          validateAndCheckIn(code.data);
        } else {
          setScanResult({
            status: 'INVALID',
            message: 'Could not detect a valid QR code in the uploaded image. Please try a clearer image or use manual entry.',
          });
        }
      };
      img.src = event.target?.result;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl my-8">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800/80 flex items-center justify-between bg-slate-950/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                QR Attendance & Entry Verification
              </h3>
              <p className="text-xs text-slate-400">
                Validate participant passes and record event attendance
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-950/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Content Area */}
        <div className="p-6 space-y-6">

          {/* Validation Result Display (If any) */}
          {scanResult && (
            <div className={`p-5 rounded-2xl border transition-all ${
              scanResult.status === 'SUCCESS'
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200'
                : scanResult.status === 'ALREADY_CHECKED_IN'
                ? 'bg-amber-500/10 border-amber-500/40 text-amber-200'
                : 'bg-rose-500/10 border-rose-500/40 text-rose-200'
            }`}>
              <div className="flex items-start gap-3">
                {scanResult.status === 'SUCCESS' && (
                  <CheckCircle2 className="w-7 h-7 text-emerald-400 flex-shrink-0 mt-0.5" />
                )}
                {scanResult.status === 'ALREADY_CHECKED_IN' && (
                  <AlertTriangle className="w-7 h-7 text-amber-400 flex-shrink-0 mt-0.5" />
                )}
                {scanResult.status === 'INVALID' && (
                  <XCircle className="w-7 h-7 text-rose-400 flex-shrink-0 mt-0.5" />
                )}

                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                      scanResult.status === 'SUCCESS'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : scanResult.status === 'ALREADY_CHECKED_IN'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    }`}>
                      {scanResult.status === 'SUCCESS' && 'Valid QR - Check-In Successful'}
                      {scanResult.status === 'ALREADY_CHECKED_IN' && 'Already Checked In'}
                      {scanResult.status === 'INVALID' && 'Invalid QR Code'}
                    </span>

                    <button
                      onClick={() => setScanResult(null)}
                      className="text-xs text-slate-400 hover:text-white underline"
                    >
                      Clear
                    </button>
                  </div>

                  <p className="text-sm font-semibold text-white">
                    {scanResult.message}
                  </p>

                  {/* Details Card if registration found */}
                  {scanResult.registration && (
                    <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2 text-xs text-slate-300 mt-2">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-slate-500 block text-[10px] uppercase">Participant / Team</span>
                          <strong className="text-white">{scanResult.registration.teamName}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[10px] uppercase">Registration ID</span>
                          <span className="font-mono text-indigo-400 font-bold">{scanResult.registration.registrationId}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80">
                        <div>
                          <span className="text-slate-500 block text-[10px] uppercase">Event Name</span>
                          <span className="text-slate-200 font-medium">{scanResult.registration.eventTitle}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[10px] uppercase">Check-In Time</span>
                          <span className="text-slate-300">
                            {new Date(scanResult.checkInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Mode Selector Tabs */}
          <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs font-semibold">
            <button
              onClick={() => setActiveTab('select')}
              className={`py-2 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'select'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Registered Passes</span>
            </button>

            <button
              onClick={() => setActiveTab('upload')}
              className={`py-2 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'upload'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Image</span>
            </button>

            <button
              onClick={() => setActiveTab('manual')}
              className={`py-2 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'manual'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>Manual Code</span>
            </button>
          </div>

          {/* TAB 1: Registered Passes Quick Check-In */}
          {activeTab === 'select' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Select a registered pass to simulate QR scan:</span>
                <span className="font-semibold text-slate-300">{registeredList.length} Registered</span>
              </div>

              {registeredList.length > 0 ? (
                <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                  {registeredList.map((reg) => {
                    const isCheckedIn = Boolean(checkins[reg.registrationId] || reg.checkedIn);

                    return (
                      <div
                        key={reg.registrationId}
                        className="p-3.5 bg-slate-950 border border-slate-800/80 rounded-xl flex items-center justify-between hover:border-slate-700 transition-colors"
                      >
                        <div className="space-y-1 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white">{reg.teamName}</span>
                            <span className="font-mono text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                              {reg.registrationId}
                            </span>
                          </div>
                          <p className="text-slate-400 text-[11px]">{reg.eventTitle} • Size: {reg.memberCount}</p>
                        </div>

                        <button
                          onClick={() => validateAndCheckIn(reg.registrationId)}
                          disabled={isCheckedIn}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
                            isCheckedIn
                              ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30 cursor-default'
                              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm'
                          }`}
                        >
                          {isCheckedIn ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Checked In</span>
                            </>
                          ) : (
                            <>
                              <QrCode className="w-3.5 h-3.5" />
                              <span>Verify & Check-In</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 text-center bg-slate-950 border border-slate-800/80 rounded-2xl space-y-2">
                  <QrCode className="w-8 h-8 text-slate-600 mx-auto" />
                  <p className="text-xs text-slate-400">No event registrations found in local storage yet.</p>
                  <p className="text-[11px] text-slate-500">Register for an event first, then verify check-in here!</p>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Upload QR Image file */}
          {activeTab === 'upload' && (
            <div className="space-y-4">
              <div
                onClick={() => fileInputRef.current?.click()}
                className="p-8 bg-slate-950 border-2 border-dashed border-slate-800 hover:border-indigo-500/50 rounded-2xl text-center cursor-pointer transition-colors space-y-3 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  <Upload className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-200">
                    Click or drag & drop downloaded QR code image
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Supports PNG, JPG files containing event pass QR code
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            </div>
          )}

          {/* TAB 3: Manual Code / Payload Entry */}
          {activeTab === 'manual' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                validateAndCheckIn(manualInput);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Registration ID or QR Payload Text
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. REG-1693892-X8A2 or paste raw QR payload"
                  value={manualInput}
                  onChange={(e) => setManualInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                Validate & Check-In
              </button>
            </form>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950/60 border-t border-slate-800 text-center">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 rounded-xl transition-colors"
          >
            Close Scanner
          </button>
        </div>

      </div>
    </div>
  );
}
