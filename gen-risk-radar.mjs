import fs from 'fs';

const content = `import React, { useState } from 'react';
import { useFloodSim } from '../context/FloodSimulationContext';
import GlassCard from '../components/common/GlassCard';
import { 
  Radar, AlertTriangle, Activity, CheckCircle2, 
  ArrowRight, ShieldAlert, Sparkles, Navigation, Bell 
} from 'lucide-react';
import { AI_EXPLAINABILITY_FACTORS } from '../data/aiModelPresets';
import { generateNowcastHydrograph } from '../utils/hydraulicEngine';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function RiskRadar() {
  const { 
    rainfallIntensity, nowcastMetrics, selectedWard, 
    setActiveTab, setIsEmergencyModalOpen 
  } = useFloodSim();

  const [selectedHorizon, setSelectedHorizon] = useState('+30m');
  const hydroData = generateNowcastHydrograph(nowcastMetrics.floodProbability, rainfallIntensity);

  return (
    <div className="p-4 space-y-6 max-w-[1920px] mx-auto">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-3 border-b border-cyan-500/30">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
              HYDRODYNAMIC NOWCASTING RADAR
            </span>
            <span className="text-xs text-slate-400 font-mono">Location: {selectedWard.name}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            AI Flood Risk Radar & Explainability Hub
          </h1>
        </div>

        <div className="flex items-center space-x-1.5 p-1 rounded-xl bg-slate-900 border border-slate-700">
          {['Current', '+15m', '+30m', '+45m', '+60m'].map(h => (
            <button
              key={h}
              onClick={() => setSelectedHorizon(h)}
              className={\`px-3 py-1.5 rounded-lg text-xs font-bold transition-all \${
                selectedHorizon === h 
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30' 
                  : 'text-slate-400 hover:text-white'
              }\`}
            >
              {h}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Radar Scanner */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <GlassCard glow className="w-full flex flex-col items-center justify-center p-8 relative overflow-hidden">
            <div className="relative w-80 h-80 rounded-full border border-cyan-500/40 flex items-center justify-center radar-grid">
              <div className="absolute w-64 h-64 rounded-full border border-cyan-500/30" />
              <div className="absolute w-48 h-48 rounded-full border border-cyan-500/25" />
              <div className="absolute w-32 h-32 rounded-full border border-cyan-500/20" />
              <div className="absolute w-16 h-16 rounded-full border border-cyan-500/15" />

              <div className="absolute w-full h-[1px] bg-cyan-500/30" />
              <div className="absolute h-full w-[1px] bg-cyan-500/30" />

              <div className="absolute inset-0 rounded-full animate-radar-sweep pointer-events-none">
                <div className="w-1/2 h-1/2 bg-gradient-to-br from-cyan-400/40 via-cyan-500/10 to-transparent origin-bottom-right rounded-tl-full" />
              </div>

              <div className="relative z-10 text-center p-4 rounded-full bg-[#070c24]/90 border border-rose-500/60 shadow-2xl shadow-rose-950/80">
                <div className="text-4xl font-black font-mono text-rose-400">{nowcastMetrics.floodProbability}%</div>
                <div className="text-[10px] font-black uppercase tracking-widest text-rose-300">
                  {nowcastMetrics.riskLevel.toUpperCase()} RISK
                </div>
                <div className="text-[9px] text-slate-400 font-mono mt-0.5">{selectedHorizon} Projection</div>
              </div>

              <div className="absolute top-16 right-20 w-3 h-3 rounded-full bg-rose-500 animate-ping" />
              <div className="absolute bottom-20 left-16 w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping-slow" />
            </div>

            <div className="flex items-center space-x-4 mt-6 text-xs text-slate-300">
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span>Critical (&gt;75%)</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span>High (50-75%)</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span>Safe (&lt;25%)</span>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Hydrograph & Contributing Factor Dials */}
        <div className="lg:col-span-7 space-y-4">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  PREDICTIVE FLOOD HYDROGRAPH (T - 30M TO T + 60M)
                </span>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">Lead-time accuracy: 94.2%</span>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hydroData}>
                  <defs>
                    <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ff2a5f" stopOpacity={0.7}/>
                      <stop offset="95%" stopColor="#ff2a5f" stopOpacity={0.0}/>
                    </linearGradient>
                    <linearGradient id="rainGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.5}/>
                      <stop offset="95%" stopColor="#00e5ff" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e295d" />
                  <XAxis dataKey="time" stroke="#64748b" textAnchor="end" tick={{ fontSize: 10 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 10 }} />
                  <Tooltip contentStyle={{ backgroundColor: '#0d1330', borderColor: '#1e295d', borderRadius: '8px', fontSize: '11px' }} />
                  <Area type="monotone" dataKey="risk" stroke="#ff2a5f" strokeWidth={2.5} fillOpacity={1} fill="url(#riskGrad)" name="Flood Risk %" />
                  <Area type="monotone" dataKey="rainfall" stroke="#00e5ff" strokeWidth={2} fillOpacity={1} fill="url(#rainGrad)" name="Rainfall (mm/h)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { label: "Rainfall Intensity", val: \`\${rainfallIntensity} mm/h\`, note: "Exceeds design load", col: "text-rose-400" },
              { label: "Drainage Capacity", val: "92% Saturation", note: "Backwater surcharge", col: "text-rose-400" },
              { label: "Water-Level Rise", val: "+0.32 m / 15m", note: "Accelerating trend", col: "text-amber-400" },
              { label: "Road Elevation", val: "3.2m MSL", note: "Saucer depression", col: "text-amber-400" },
              { label: "Historical Frequency", val: "84% Recurrence", note: "Matches 2023 deluge", col: "text-cyan-400" },
              { label: "Nearby Blockage", val: "48% Chokepoint", note: "Culvert vent 4 clogged", col: "text-rose-400" },
            ].map((f, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">{f.label}</div>
                <div className={\`text-base font-bold font-mono \${f.col}\`}>{f.val}</div>
                <div className="text-[10px] text-slate-500">{f.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Explainable AI & Action Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard className="space-y-4">
          <div className="flex items-center space-x-2 pb-2 border-b border-cyan-500/30">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-black text-white uppercase tracking-wider">
              EXPLAINABLE AI: WHY IS THIS LOCATION AT RISK?
            </h3>
          </div>

          <div className="space-y-3">
            {AI_EXPLAINABILITY_FACTORS.map((factor, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-200">{factor.name}</span>
                  <span className="font-mono text-cyan-400 font-bold">Weight: {factor.weight}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full"
                    style={{ width: \`\${factor.weight * 2.5}%\`, backgroundColor: factor.impactColor }}
                  />
                </div>
                <div className="text-[11px] text-slate-400">{factor.value}</div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="space-y-4">
          <div className="flex items-center space-x-2 pb-2 border-b border-rose-500/30">
            <ShieldAlert className="w-5 h-5 text-rose-400" />
            <h3 className="text-sm font-black text-white uppercase tracking-wider">
              PRESCRIPTIVE INTELLIGENCE: WHAT SHOULD HAPPEN NOW?
            </h3>
          </div>

          <div className="space-y-3">
            {[
              {
                title: "1. Alert Nearby Residents",
                desc: "Send high-priority Tamil & English voice/SMS alerts with safe evacuation detours.",
                btn: "Issue Warning",
                action: () => setIsEmergencyModalOpen(true),
                danger: true
              },
              {
                title: "2. Restrict Traffic on Affected Corridors",
                desc: "Deploy smart barricades at 100ft Bypass & Vijayanagar Junction to prevent vehicle stalling.",
                btn: "Route Intelligence",
                action: () => setActiveTab('safe-route')
              },
              {
                title: "3. Inspect & De-silt Drainage Chokepoints",
                desc: "Dispatch high-velocity suction unit to clear 48% blockage at Inflow Sump 4.",
                btn: "View Blockage AI",
                action: () => setActiveTab('blockage-vision')
              },
              {
                title: "4. Pre-activate Guru Nanak Stadium Shelter",
                desc: "Open shelter doors, verify 1200-person capacity, stock medical & clean water kits.",
                btn: "Command Centre",
                action: () => setActiveTab('command-center')
              }
            ].map((act, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-slate-200">{act.title}</div>
                  <div className="text-[11px] text-slate-400 leading-relaxed">{act.desc}</div>
                </div>
                <button
                  onClick={act.action}
                  className={\`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all \${
                    act.danger 
                      ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-md shadow-rose-950/80' 
                      : 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/30'
                  }\`}
                >
                  {act.btn}
                </button>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
`;

fs.writeFileSync('src/pages/RiskRadar.jsx', content, 'utf8');
console.log('src/pages/RiskRadar.jsx generated');
