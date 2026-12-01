import fs from 'fs';

const content = `import React, { useState } from 'react';
import { useFloodSim } from '../context/FloodSimulationContext';
import GlassCard from '../components/common/GlassCard';
import { 
  Network, Droplets, Gauge, AlertTriangle, 
  Power, RefreshCw, CheckCircle2, ChevronRight, Activity, Zap 
} from 'lucide-react';
import { DRAINAGE_CHANNELS } from '../data/mockCityData';

export default function DrainageTwin() {
  const { nowcastMetrics, pumpsActive, togglePump, setActiveTab } = useFloodSim();
  const [selectedDrain, setSelectedDrain] = useState(DRAINAGE_CHANNELS[0]);

  return (
    <div className="p-4 space-y-6 max-w-[1920px] mx-auto">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-3 border-b border-cyan-500/30">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
              LIVING HYDRAULIC SCHEMATIC
            </span>
            <span className="text-xs text-slate-400 font-mono">Real-time Sluice & Pumping Twin</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Drainage Digital Twin & Hydraulic Network
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-slate-300 font-mono">Hydraulic solver rate: 10 Hz</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Living SVG Hydraulic Pipeline Visualizer */}
        <div className="lg:col-span-8">
          <GlassCard glow className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <Network className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  HYDRODYNAMIC TOPOLOGY & FLOW VECTORS
                </span>
              </div>
              <div className="flex items-center space-x-3 text-[11px] font-mono">
                <span className="text-cyan-400">● Normal Flow</span>
                <span className="text-amber-400">● Surcharged</span>
                <span className="text-rose-400">● Critical Backwater</span>
              </div>
            </div>

            <div className="relative w-full h-[420px] bg-[#05091e] rounded-xl border border-slate-800 p-4 flex items-center justify-center overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 800 400">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(30, 41, 93, 0.4)" strokeWidth="1"/>
                  </pattern>
                  <linearGradient id="critFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ff2a5f" />
                    <stop offset="100%" stopColor="#ff7b00" />
                  </linearGradient>
                </defs>
                <rect width="800" height="400" fill="url(#grid)" />

                {/* Buckingham Canal */}
                <path
                  d="M 50 100 Q 250 120 450 180 T 750 250"
                  fill="none"
                  stroke={nowcastMetrics.drainageLoadPct > 80 ? "url(#critFlow)" : "#00e5ff"}
                  strokeWidth="10"
                  strokeDasharray="16, 8"
                  className="animate-flow-dash cursor-pointer"
                  onClick={() => setSelectedDrain(DRAINAGE_CHANNELS[0])}
                />

                {/* Velachery Main */}
                <path
                  d="M 120 300 Q 280 280 450 180"
                  fill="none"
                  stroke="#ff2a5f"
                  strokeWidth="8"
                  strokeDasharray="12, 6"
                  className="animate-flow-dash cursor-pointer"
                  onClick={() => setSelectedDrain(DRAINAGE_CHANNELS[1])}
                />

                {/* Mambalam Canal */}
                <path
                  d="M 180 50 Q 320 80 450 180"
                  fill="none"
                  stroke="#ffb703"
                  strokeWidth="6"
                  strokeDasharray="10, 5"
                  className="animate-flow-dash cursor-pointer"
                  onClick={() => setSelectedDrain(DRAINAGE_CHANNELS[2])}
                />

                {/* Outfall */}
                <path
                  d="M 450 180 L 760 180"
                  fill="none"
                  stroke="#00f59b"
                  strokeWidth="12"
                  strokeDasharray="20, 10"
                  className="animate-flow-dash"
                />

                {/* Pumping Nodes */}
                <g transform="translate(450, 180)" className="cursor-pointer" onClick={() => togglePump('pump-vlc')}>
                  <circle r="22" fill="#0b122e" stroke={pumpsActive['pump-vlc'] ? "#00f59b" : "#ff2a5f"} strokeWidth="3" />
                  <text y="4" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">PUMP #4</text>
                </g>

                <g transform="translate(120, 300)" className="cursor-pointer" onClick={() => setSelectedDrain(DRAINAGE_CHANNELS[1])}>
                  <circle r="18" fill="#180918" stroke="#ff2a5f" strokeWidth="2.5" />
                  <text y="4" textAnchor="middle" fill="#ff2a5f" fontSize="9" fontWeight="bold">BLK-01</text>
                </g>

                <g transform="translate(760, 180)">
                  <circle r="20" fill="#0b122e" stroke="#00e5ff" strokeWidth="2" />
                  <text y="4" textAnchor="middle" fill="#00e5ff" fontSize="9" fontWeight="bold">SEA OUT</text>
                </g>

                <text x="60" y="85" fill="#94a3b8" fontSize="11" fontWeight="bold">Buckingham Canal (North)</text>
                <text x="120" y="335" fill="#ff2a5f" fontSize="11" fontWeight="bold">Velachery Link (48% Blockage)</text>
                <text x="180" y="40" fill="#ffb703" fontSize="11" fontWeight="bold">Mambalam Canal Branch</text>
                <text x="620" y="160" fill="#00f59b" fontSize="11" fontWeight="bold">Adyar Estuary Outfall</text>
              </svg>

              <div className="absolute top-4 left-4 p-2.5 rounded-lg bg-slate-900/90 border border-slate-700 text-xs font-mono space-y-1">
                <div className="text-slate-400">Total Runoff Inflow:</div>
                <div className="text-sm font-bold text-rose-400">88.4 m³/s</div>
              </div>

              <div className="absolute bottom-4 right-4 p-2.5 rounded-lg bg-slate-900/90 border border-slate-700 text-xs font-mono space-y-1 text-right">
                <div className="text-slate-400">Discharge to Bay of Bengal:</div>
                <div className="text-sm font-bold text-emerald-400">64.2 m³/s</div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right: Selected Drainage Inspector */}
        <div className="lg:col-span-4 space-y-4">
          <GlassCard glow className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-cyan-500/30">
              <div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
                  {selectedDrain.type}
                </span>
                <h3 className="text-base font-bold text-white mt-1">{selectedDrain.name}</h3>
              </div>
              <span className="text-xs font-mono text-slate-400">ID: {selectedDrain.id}</span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-400">Conduit Capacity Utilization:</span>
                  <span className="font-mono font-bold text-rose-400">{selectedDrain.loadPct}%</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-500 via-amber-500 to-rose-500" 
                    style={{ width: \`\${selectedDrain.loadPct}%\` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="text-[10px] text-slate-400">Max Design Flow</div>
                  <div className="text-sm font-bold text-slate-200 font-mono mt-0.5">{selectedDrain.capacityM3s} m³/s</div>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="text-[10px] text-slate-400">Current Measured Flow</div>
                  <div className="text-sm font-bold text-cyan-300 font-mono mt-0.5">{selectedDrain.currentFlowM3s} m³/s</div>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="text-[10px] text-slate-400">Blockage Level</div>
                  <div className="text-sm font-bold text-amber-400 font-mono mt-0.5">{selectedDrain.blockagePct}% Choked</div>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <div className="text-[10px] text-slate-400">Telemetry Status</div>
                  <div className="text-sm font-bold text-rose-400 font-mono mt-0.5">{selectedDrain.status}</div>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                <span>SCADA Pumping Controls</span>
                <span className="text-[10px] text-cyan-400">Emergency Override</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-700">
                <div>
                  <div className="text-xs font-semibold text-white">Velachery Sluice Pump #4</div>
                  <div className="text-[10px] text-slate-400">Capacity: 45 m³/s Submersible</div>
                </div>
                <button
                  onClick={() => togglePump('pump-vlc')}
                  className={\`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-all \${
                    pumpsActive['pump-vlc'] 
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-950/80' 
                      : 'bg-rose-600 hover:bg-rose-500 text-white'
                  }\`}
                >
                  <Power className="w-3.5 h-3.5" />
                  <span>{pumpsActive['pump-vlc'] ? 'RUNNING' : 'STOPPED'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => setActiveTab('blockage-vision')}
                className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-bold border border-cyan-500/30 text-center"
              >
                Inspect Blockages
              </button>
              <button
                onClick={() => setActiveTab('what-if')}
                className="py-2.5 px-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-bold text-center"
              >
                Simulate Capacity
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
`;

fs.writeFileSync('src/pages/DrainageTwin.jsx', content, 'utf8');
console.log('src/pages/DrainageTwin.jsx generated');
