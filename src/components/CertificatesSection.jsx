import React, { useState, useEffect, useRef } from 'react';
import { Award, Download, CheckCircle2, ShieldCheck, Sparkles, X, QrCode, Calendar, Building } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';

export default function CertificatesSection({ events, activeRegistration }) {
  const [certifiedRegistrations, setCertifiedRegistrations] = useState([]);
  const [selectedCert, setSelectedCert] = useState(null);
  const certCanvasRef = useRef(null);

  useEffect(() => {
    try {
      const storedRegs = localStorage.getItem('ceh_registrations');
      const regs = storedRegs ? JSON.parse(storedRegs) : {};
      const storedCheckins = localStorage.getItem('ceh_checkins');
      const checkins = storedCheckins ? JSON.parse(storedCheckins) : {};

      const list = Object.values(regs).filter(
        (reg) => Boolean(checkins[reg.registrationId] || reg.checkedIn)
      );

      setCertifiedRegistrations(list);

      if (activeRegistration) {
        setSelectedCert(activeRegistration);
      }
    } catch (err) {
      console.error('Error loading certified registrations:', err);
    }
  }, [activeRegistration]);

  const handleDownloadCert = () => {
    if (!selectedCert) return;

    // Create custom canvas certificate export
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 840;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background Gradient
    const gradient = ctx.createLinearGradient(0, 0, 1200, 840);
    gradient.addColorStop(0, '#090d16');
    gradient.addColorStop(1, '#0f172a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1200, 840);

    // Border
    ctx.lineWidth = 12;
    ctx.strokeStyle = '#4f46e5';
    ctx.strokeRect(30, 30, 1140, 780);

    ctx.lineWidth = 2;
    ctx.strokeStyle = '#818cf8';
    ctx.strokeRect(44, 44, 1112, 752);

    // Header Text
    ctx.textAlign = 'center';
    ctx.fillStyle = '#818cf8';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('COLLEGE EVENT HUB • OFFICIAL CERTIFICATE', 600, 120);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'extrabold 46px sans-serif';
    ctx.fillText('CERTIFICATE OF PARTICIPATION', 600, 200);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '20px sans-serif';
    ctx.fillText('This certificate is proudly awarded to', 600, 270);

    // Participant Name
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 44px sans-serif';
    ctx.fillText(selectedCert.teamName || 'Participant', 600, 350);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '20px sans-serif';
    ctx.fillText('for successfully participating and completing entry check-in for', 600, 420);

    // Event Title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(selectedCert.eventTitle || 'College Event', 600, 490);

    // Certificate ID & Date
    ctx.fillStyle = '#64748b';
    ctx.font = '16px monospace';
    ctx.fillText(`CERTIFICATE ID: CERT-${selectedCert.registrationId}`, 600, 570);

    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(`VERIFIED CHECK-IN • ${new Date(selectedCert.checkInTime || Date.now()).toLocaleDateString()}`, 600, 620);

    // Seal Badge Text
    ctx.fillStyle = '#4f46e5';
    ctx.fillRect(500, 680, 200, 50);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('OFFICIAL SEAL ✓', 600, 712);

    // Export image download
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `Certificate_${selectedCert.teamName.replace(/\s+/g, '_')}_${selectedCert.registrationId}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 bg-slate-900/90 border border-slate-800 rounded-3xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            <Award className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Official Certificates & Badges
          </h1>
          <p className="text-slate-400 text-sm max-w-xl">
            Verified digital certificates issued automatically upon QR check-in completion at partner college events.
          </p>
        </div>
      </div>

      {/* Certificates List */}
      {certifiedRegistrations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifiedRegistrations.map((cert) => (
            <div
              key={cert.registrationId}
              className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-xl hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    CERT-{cert.registrationId}
                  </span>
                  <ShieldCheck className="w-6 h-6 text-emerald-400" />
                </div>

                <div className="pt-2">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Awarded To</span>
                  <h3 className="text-xl font-bold text-white leading-tight">
                    {cert.teamName}
                  </h3>
                </div>

                <div>
                  <span className="text-[11px] text-slate-500 block uppercase">Event</span>
                  <p className="text-sm font-semibold text-indigo-300 line-clamp-1">
                    {cert.eventTitle}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedCert(cert)}
                className="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2"
              >
                <Award className="w-4 h-4" />
                <span>View & Print Certificate</span>
              </button>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="py-20 text-center bg-slate-900/40 border border-slate-800/80 rounded-3xl p-8 space-y-4 max-w-lg mx-auto">
          <div className="w-16 h-16 bg-slate-800/80 text-emerald-400 rounded-2xl flex items-center justify-center mx-auto">
            <Award className="w-8 h-8 text-emerald-400" />
          </div>
          <h3 className="text-xl font-bold text-white">No Verified Certificates Yet</h3>
          <p className="text-slate-400 text-sm">
            Certificates are issued automatically once your event pass QR code is scanned and checked in at the venue.
          </p>
        </div>
      )}

      {/* Certificate Viewer Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-indigo-500/40 rounded-3xl overflow-hidden shadow-2xl my-8">
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-slate-950/80 text-slate-400 hover:text-white border border-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Rendered Certificate Card */}
            <div className="p-8 sm:p-10 space-y-6 text-center bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 relative">
              <div className="border-4 border-indigo-500/40 p-6 sm:p-8 rounded-2xl relative space-y-6">
                
                <div className="space-y-1">
                  <div className="flex items-center justify-center gap-1.5 text-indigo-400 text-xs font-extrabold tracking-widest uppercase">
                    <Sparkles className="w-4 h-4" />
                    <span>College Event Hub</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    CERTIFICATE OF PARTICIPATION
                  </h2>
                </div>

                <p className="text-xs text-slate-400">This certificate is officially presented to</p>

                <div className="py-2">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-300 to-purple-400">
                    {selectedCert.teamName}
                  </h3>
                </div>

                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  For active participation and verified attendance at <strong>{selectedCert.eventTitle}</strong>.
                </p>

                {/* QR Seal Bar */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-left text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block font-semibold">Certificate ID</span>
                    <span className="font-mono text-indigo-400 font-bold">CERT-{selectedCert.registrationId}</span>
                  </div>

                  <div className="p-2 bg-white rounded-lg inline-block">
                    <QRCodeCanvas
                      value={`VERIFIED-CERT-${selectedCert.registrationId}`}
                      size={60}
                      level="L"
                    />
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-emerald-400 font-bold uppercase block">Verification</span>
                    <span className="text-slate-300 font-medium">Verified Entry ✓</span>
                  </div>
                </div>

              </div>

              <div className="pt-2">
                <button
                  onClick={handleDownloadCert}
                  className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-600/30 inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Certificate Image</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
