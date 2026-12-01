import React from 'react';
import { useFloodSim } from '../../context/FloodSimulationContext';
import { 
  X, AlertTriangle, Droplets, Activity, Gauge, 
  Navigation, BellRing, UserCheck, ShieldCheck, MapPin, Clock 
} from 'lucide-react';
import { computeFloodNowcast } from '../../utils/hydraulicEngine';

export default function WardDetailDrawer() {
  const { 
    selectedWard, setSelectedWard, 
    rainfallIntensity, rainfallDuration, blockageLevel,
    setActiveTab, setIsEmergencyModalOpen, addMunicipalTask 
  } = useFloodSim();

  if (!selectedWard) return null;

  // Compute dynamic ward metrics
  const wardNowcast = computeFloodNowcast({
    rainfallIntensityMm: selectedWard.id === 'ward-12' ? rainfallIntensity : Math.max(20, rainfallIntensity - 15),
    durationMinutes: rainfallDuration,
    blockagePct: selectedWard.id === 'ward-12' ? blockageLevel : Math.max(10, blockageLevel - 15),
    drainageBaseCapacity: 100
  });

  const handleIssueAlert = () => {
    setIsEmergencyModalOpen(true);
  };

  const handleAssignTeam = () => {
    addMunicipalTask({
      wardId: selectedWard.id,
      location: `${selectedWard.name} - Low Lying Chokepoint`,
      issue: `Priority De-silting & Flood Barrier Deployment (${wardNowcast.riskLevel} Risk)`,
      priority: wardNowcast.riskLevel === 'Critical' ? 'Critical' : 'High',
      assignedTeam: "Quick Response Pump Team Alpha",
      etaMinutes: 15
    });
    alert(`Municipal Emergency Team assigned to ${selectedWard.name}! View task in Command Centre.`);
  };

  return (
    <div className="absolute top-4 right-4 z-30 w-96 max-h-[92%] overflow-y-auto glass-panel-glow rounded-2xl p-5 border border-cyan-500/40 shadow-2xl backdrop-blur-xl animate-slide-left space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between pb-3 border-b border-cyan-500/30">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 uppercase">
              {selectedWard.zone}
            </span>
            <span className="text-xs text-slate-400 font-mono">ID: {selectedWard.id.toUpperCase()}</span>
          </div>
          <h3 className="text-lg font-black text-white mt-1">{selectedWard.name}</h3>
        </div>
        <button
          onClick={() => setSelectedWard(null)}
          className="p-1 rounded-lg bg-slate-900/60 hover:bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Risk Badge Bar */}
      <div className={`p-3.5 rounded-xl border flex items-center justify-between ${
        wardNowcast.riskLevel === 'Critical' ? 'bg-rose-950/50 border-rose-500/60 text-rose-200' :
        wardNowcast.riskLevel === 'High' ? 'bg-amber-950/50 border-amber-500/60 text-amber-200' :
        'bg-emerald-950/50 border-emerald-500/60 text-emerald-200'
      }`}>
        <div className="flex items-center space-x-2.5">
          <AlertTriangle className={`w-6 h-6 ${wardNowcast.riskLevel === 'Critical' ? 'animate-bounce text-rose-400' : 'text-amber-400'}`} />
          <div>
            <div className="text-xs font-bold uppercase tracking-wider">Current Flood Risk</div>
            <div className="text-xl font-black font-mono">{wardNowcast.riskLevel.toUpperCase()} ({wardNowcast.floodProbability}%)</div>
          </div>
        </div>
        <div className="text-right font-mono">
          <div className="text-[10px] text-slate-400 uppercase">Nowcast Depth</div>
          <div className="text-base font-bold text-cyan-300">{wardNowcast.predictedDepth} m</div>
        </div>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-2 gap-2.5 text-xs">
        <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800">
          <div className="text-slate-400 text-[10px] flex items-center space-x-1">
            <Droplets className="w-3 h-3 text-blue-400" />
            <span>Rainfall Intensity</span>
          </div>
          <div className="text-sm font-bold text-slate-200 font-mono mt-0.5">{rainfallIntensity} mm/hr</div>
        </div>

        <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800">
          <div className="text-slate-400 text-[10px] flex items-center space-x-1">
            <Gauge className="w-3 h-3 text-cyan-400" />
            <span>Drainage Load</span>
          </div>
          <div className="text-sm font-bold text-rose-400 font-mono mt-0.5">{wardNowcast.drainageLoadPct}% Saturation</div>
        </div>

        <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800">
          <div className="text-slate-400 text-[10px] flex items-center space-x-1">
            <Activity className="w-3 h-3 text-amber-400" />
            <span>Blockage Level</span>
          </div>
          <div className="text-sm font-bold text-amber-300 font-mono mt-0.5">{blockageLevel}% Choked</div>
        </div>

        <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800">
          <div className="text-slate-400 text-[10px] flex items-center space-x-1">
            <Clock className="w-3 h-3 text-purple-400" />
            <span>Prediction Horizon</span>
          </div>
          <div className="text-sm font-bold text-purple-300 font-mono mt-0.5">{wardNowcast.timeToPeakMinutes} mins to peak</div>
        </div>
      </div>

      {/* Hydraulic & Terrain Insights */}
      <div className="space-y-2 text-xs">
        <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1.5">
          <div className="font-semibold text-slate-300 flex items-center space-x-1.5">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>Topographic & Drainage Condition:</span>
          </div>
          <p className="text-slate-400 leading-relaxed text-[11px]">{selectedWard.statusNote}</p>
          <div className="text-[10px] text-cyan-400 font-mono pt-1">
            Elevation: {selectedWard.elevationM}m MSL | Pop: {selectedWard.population.toLocaleString()}
          </div>
        </div>

        {/* Affected Corridors */}
        <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1.5">
          <div className="font-semibold text-slate-300">Vulnerable Road Corridors:</div>
          <div className="flex flex-wrap gap-1">
            {selectedWard.affectedRoads.map((rd, i) => (
              <span key={i} className="px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/30 text-rose-300 text-[10px] font-mono">
                {rd}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons Matrix */}
      <div className="grid grid-cols-2 gap-2 pt-2">
        <button
          onClick={() => setActiveTab('risk-radar')}
          className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold border border-cyan-500/30 flex items-center justify-center space-x-1.5 transition-all"
        >
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          <span>View In Radar</span>
        </button>

        <button
          onClick={() => setActiveTab('safe-route')}
          className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 text-xs font-semibold border border-emerald-500/30 flex items-center justify-center space-x-1.5 transition-all"
        >
          <Navigation className="w-3.5 h-3.5 text-emerald-400" />
          <span>Find Safe Route</span>
        </button>

        <button
          onClick={handleIssueAlert}
          className="py-2.5 px-3 rounded-xl bg-rose-600/90 hover:bg-rose-500 text-white text-xs font-bold shadow-md shadow-rose-950/80 flex items-center justify-center space-x-1.5 transition-all"
        >
          <BellRing className="w-3.5 h-3.5" />
          <span>Issue Warning</span>
        </button>

        <button
          onClick={handleAssignTeam}
          className="py-2.5 px-3 rounded-xl bg-cyan-600/90 hover:bg-cyan-500 text-slate-950 text-xs font-bold shadow-md shadow-cyan-950/80 flex items-center justify-center space-x-1.5 transition-all"
        >
          <UserCheck className="w-3.5 h-3.5 text-slate-950" />
          <span>Assign Team</span>
        </button>
      </div>
    </div>
  );
}
