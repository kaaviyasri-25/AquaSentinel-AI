import fs from 'fs';

const content = `import React, { useState } from 'react';
import { useFloodSim } from '../context/FloodSimulationContext';
import GlassCard from '../components/common/GlassCard';
import { 
  Smartphone, ShieldAlert, AlertTriangle, Navigation, 
  Home, Camera, PhoneCall, Radio, CheckCircle2, LifeBuoy, MapPin, Send, X 
} from 'lucide-react';
import AudioBroadcastPlayer from '../components/common/AudioBroadcastPlayer';
import { TAMIL_ALERTS } from '../data/aiModelPresets';
import { SHELTERS } from '../data/mockCityData';

export default function CitizenEmergencyMode() {
  const { nowcastMetrics, setActiveTab, setIsEmergencyModalOpen, addMunicipalTask } = useFloodSim();
  const [sosSent, setSosSent] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportText, setReportText] = useState("Water is rising near 3rd Cross Street, around 2 feet deep near cars.");
  const [reportSent, setReportSent] = useState(false);

  const handleSos = () => {
    setSosSent(true);
    addMunicipalTask({
      wardId: "ward-12",
      location: "Velachery 100ft Rd, Citizen GPS Lock (12.9815, 80.2180)",
      issue: "SOS CITIZEN EMERGENCY RESCUE: Inundation entrapment reported",
      priority: "Critical",
      assignedTeam: "NDRF Inflatable Boat Rescue Unit 2",
      etaMinutes: 12
    });
  };

  const handleCitizenReport = (e) => {
    e.preventDefault();
    addMunicipalTask({
      wardId: "ward-12",
      location: "Velachery 3rd Cross Street",
      issue: \`Citizen Flood Report: \${reportText}\`,
      priority: "High",
      assignedTeam: "Quick Response Inspection Squad",
      etaMinutes: 25
    });
    setReportSent(true);
    setTimeout(() => {
      setShowReportModal(false);
      setReportSent(false);
    }, 1800);
  };

  return (
    <div className="p-4 space-y-6 max-w-xl mx-auto">
      {/* Mobile-First Frame Header */}
      <div className="text-center space-y-1 pb-2 border-b border-cyan-500/30">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-mono font-bold">
          <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
          <span>CITIZEN EMERGENCY ASSIST (TAMIL NADU DISASTER PROTOCOL)</span>
        </div>
        <h1 className="text-2xl font-black text-white">AquaSentinel Citizen Mode</h1>
        <p className="text-xs text-slate-400">Panic-resistant instant decision & evacuation support</p>
      </div>

      {/* "My Safety Status" Card */}
      <div className={\`p-5 rounded-2xl border-2 shadow-2xl transition-all \${
        nowcastMetrics.riskLevel === 'Critical' 
          ? 'bg-gradient-to-b from-[#24091a] to-[#0e122b] border-rose-500 shadow-rose-950/80' 
          : 'bg-gradient-to-b from-[#09221c] to-[#0e122b] border-emerald-500 shadow-emerald-950/80'
      }\`}>
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold text-slate-200">Current GPS: Velachery West (Ward 12)</span>
          </div>
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
        </div>

        <div className="py-4 text-center space-y-1">
          <div className="text-xs uppercase font-bold tracking-widest text-slate-400">YOUR SAFETY STATUS</div>
          <div className="text-3xl font-black font-mono text-rose-400">
            {nowcastMetrics.riskLevel === 'Critical' ? 'UNSAFE — HIGH INUNDATION RISK' : 'MODERATE RISK'}
          </div>
          <p className="text-xs text-rose-200/90 max-w-sm mx-auto pt-1">
            Water level rising rapidly within the next {nowcastMetrics.timeToPeakMinutes} minutes. Stay off ground floors and avoid flooded roads.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
            <div className="text-[10px] text-slate-400 uppercase">Nowcast Depth</div>
            <div className="text-base font-bold font-mono text-cyan-300">{nowcastMetrics.predictedDepth} m</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
            <div className="text-[10px] text-slate-400 uppercase">Nearest Shelter</div>
            <div className="text-xs font-bold text-emerald-300 truncate">Guru Nanak Stadium</div>
          </div>
        </div>
      </div>

      {/* 1-Tap SOS Rescue Trigger */}
      <div>
        <button
          onClick={handleSos}
          disabled={sosSent}
          className={\`w-full py-4 px-6 rounded-2xl font-black text-sm uppercase tracking-wider flex items-center justify-center space-x-3 shadow-2xl transition-all transform active:scale-95 \${
            sosSent 
              ? 'bg-emerald-600 text-white border-2 border-emerald-400' 
              : 'bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-500 hover:to-red-600 text-white border-2 border-rose-400 shadow-rose-950 animate-pulse'
          }\`}
        >
          <LifeBuoy className="w-6 h-6 animate-spin" />
          <span>{sosSent ? 'SOS DISPATCHED — NDRF RESCUE TEAM EN ROUTE (ETA: 12 MINS)' : '1-TAP EMERGENCY SOS RESCUE'}</span>
        </button>
      </div>

      {/* Regional Tamil Audio Voice Broadcast Player */}
      <AudioBroadcastPlayer 
        text={TAMIL_ALERTS.criticalWarning} 
        language="ta-IN" 
        title="தமிழ் அவசர வெள்ள எச்சரிக்கை (Tamil Audio)" 
      />

      {/* Fast Citizen Action Buttons Grid */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => setActiveTab('safe-route')}
          className="p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-cyan-500/40 text-left space-y-1 shadow-lg transition-all group"
        >
          <Navigation className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
          <div className="text-xs font-bold text-white">Find Safe Route</div>
          <div className="text-[10px] text-slate-400">Dry evacuation path bypassing 100ft road</div>
        </button>

        <button
          onClick={() => setShowReportModal(true)}
          className="p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-amber-500/40 text-left space-y-1 shadow-lg transition-all group"
        >
          <Camera className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
          <div className="text-xs font-bold text-white">Report Flooding</div>
          <div className="text-[10px] text-slate-400">Upload live street photo to Municipal AI</div>
        </button>

        <button
          onClick={() => setIsEmergencyModalOpen(true)}
          className="p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-rose-500/40 text-left space-y-1 shadow-lg transition-all group"
        >
          <AlertTriangle className="w-5 h-5 text-rose-400 group-hover:scale-110 transition-transform" />
          <div className="text-xs font-bold text-white">View Active Alerts</div>
          <div className="text-[10px] text-slate-400">SMS & Regional warning bulletin</div>
        </button>

        <button
          onClick={() => {
            alert("Dialing Tamil Nadu State Disaster Helpline: 1077 (Simulated Call)");
          }}
          className="p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-emerald-500/40 text-left space-y-1 shadow-lg transition-all group"
        >
          <PhoneCall className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
          <div className="text-xs font-bold text-white">Call Helpline 1077</div>
          <div className="text-[10px] text-slate-400">24/7 Disaster Control Room</div>
        </button>
      </div>

      {/* Nearest Relief Shelters List */}
      <GlassCard className="space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <Home className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              VERIFIED DRY RELIEF SHELTERS
            </span>
          </div>
          <span className="text-[10px] text-cyan-400">Open & Safe</span>
        </div>

        <div className="space-y-2 text-xs">
          {SHELTERS.map(shl => (
            <div key={shl.id} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
              <div className="flex justify-between items-center">
                <span className="font-bold text-slate-200">{shl.name}</span>
                <span className="font-mono text-emerald-400 font-bold">{shl.elevationM}m MSL</span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>Occupancy: {shl.currentOccupancy} / {shl.capacity} persons</span>
                <span className="text-cyan-300 font-mono">{shl.contact}</span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Citizen Flood Reporting Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-[#0d1435] border border-cyan-500/40 rounded-2xl p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <Camera className="w-4 h-4 text-cyan-400" />
                <h3 className="text-xs font-bold text-white uppercase">Report Street Flooding</h3>
              </div>
              <button onClick={() => setShowReportModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCitizenReport} className="space-y-3">
              <div>
                <label className="text-[10px] text-slate-400 uppercase font-semibold">Location / Landmark</label>
                <input
                  type="text"
                  defaultValue="Velachery 3rd Cross Street"
                  className="w-full mt-1 p-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-400 uppercase font-semibold">Describe Waterlogging & Damage</label>
                <textarea
                  rows="3"
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                  className="w-full mt-1 p-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white"
                />
              </div>

              <div className="p-3 border-2 border-dashed border-slate-700 rounded-xl text-center text-xs text-slate-400">
                📸 Attach Live Camera Photo (Simulated Geotag Locked)
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg flex items-center justify-center space-x-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Citizen Report to Municipal Twin</span>
              </button>

              {reportSent && (
                <div className="p-2 rounded bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold text-center">
                  ✓ Report successfully uploaded! Assigned to Quick Response Inspection Squad.
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
`;

fs.writeFileSync('src/pages/CitizenEmergencyMode.jsx', content, 'utf8');
console.log('src/pages/CitizenEmergencyMode.jsx generated');
