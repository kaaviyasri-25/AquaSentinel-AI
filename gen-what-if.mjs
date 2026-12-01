import fs from 'fs';

const content = `import React, { useState } from 'react';
import { useFloodSim } from '../context/FloodSimulationContext';
import GlassCard from '../components/common/GlassCard';
import { 
  Sliders, CloudRain, Clock, AlertOctagon, 
  Gauge, Waves, Sparkles, RefreshCw, ArrowRight, ShieldAlert, CheckCircle2 
} from 'lucide-react';

export default function WhatIfSimulator() {
  const { 
    rainfallIntensity, setRainfallIntensity,
    rainfallDuration, setRainfallDuration,
    blockageLevel, setBlockageLevel,
    drainageCapacity, setDrainageCapacity,
    tideLevel, setTideLevel,
    activePreset, applyPresetScenario,
    nowcastMetrics, setActiveTab, setIsEmergencyModalOpen
  } = useFloodSim();

  const [compareSplit, setCompareSplit] = useState(50); // slider position for before/after

  return (
    <div className="p-4 space-y-6 max-w-[1920px] mx-auto">
      {/* Title */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-3 border-b border-cyan-500/30">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
              HYDRODYNAMIC SCENARIO ENGINE
            </span>
            <span className="text-xs text-slate-400 font-mono">Real-time Runoff-Drainage Coupling</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            “Change the Rain. See the Risk.”
          </h1>
        </div>

        <button
          onClick={() => applyPresetScenario('scenario-1')}
          className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-semibold flex items-center space-x-1.5 transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset to Normal Baseline</span>
        </button>
      </div>

      {/* Preset Scenarios Selector Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { id: 'scenario-1', title: 'Scenario 1: Normal Monsoonal Shower', rain: '20 mm/hr', blk: '15% Blockage', risk: 'Low (12%)', col: 'border-emerald-500/40 bg-emerald-950/20' },
          { id: 'scenario-2', title: 'Scenario 2: Heavy Cloudburst Inflow', rain: '70 mm/hr', blk: '25% Blockage', risk: 'High (68%)', col: 'border-amber-500/40 bg-amber-950/20' },
          { id: 'scenario-3', title: 'Scenario 3: Heavy Rain + Silt Blockage', rain: '100 mm/hr', blk: '60% Blockage', risk: 'Critical (86%)', col: 'border-rose-500/50 bg-rose-950/30' },
          { id: 'scenario-4', title: 'Scenario 4: Cyclone Michaung Extreme', rain: '140 mm/hr', blk: '75% Blockage', risk: 'Catastrophic (98%)', col: 'border-purple-500/50 bg-purple-950/30' },
        ].map(sc => (
          <button
            key={sc.id}
            onClick={() => applyPresetScenario(sc.id)}
            className={\`p-4 rounded-xl border text-left transition-all relative overflow-hidden \${sc.col} \${
              activePreset === sc.id ? 'ring-2 ring-cyan-400 shadow-lg shadow-cyan-950/80 scale-[1.02]' : 'opacity-80 hover:opacity-100'
            }\`}
          >
            <div className="text-xs font-bold text-white truncate">{sc.title}</div>
            <div className="flex items-center justify-between mt-2 text-xs font-mono">
              <span className="text-cyan-300">{sc.rain}</span>
              <span className="text-amber-300">{sc.blk}</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Risk Assessment:</span>
              <span className="font-bold font-mono text-white">{sc.risk}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Main Sliders Grid & Real-time Twin Feedback */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Controls Panel */}
        <div className="lg:col-span-6 space-y-4">
          <GlassCard glow className="space-y-5 p-6">
            <div className="flex items-center justify-between pb-2 border-b border-cyan-500/30">
              <div className="flex items-center space-x-2">
                <Sliders className="w-5 h-5 text-cyan-400" />
                <h3 className="text-sm font-black text-white uppercase tracking-wider">
                  HYDRAULIC SIMULATION PARAMETERS
                </h3>
              </div>
              <span className="text-xs font-mono text-cyan-400">Live Coupled Solver</span>
            </div>

            {/* Slider 1: Rainfall Intensity */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-200 flex items-center space-x-1.5">
                  <CloudRain className="w-4 h-4 text-cyan-400" />
                  <span>Precipitation Intensity (I):</span>
                </span>
                <span className="font-mono font-bold text-cyan-300 text-sm px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30">
                  {rainfallIntensity} mm/hr
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="160"
                step="5"
                value={rainfallIntensity}
                onChange={(e) => setRainfallIntensity(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>10 mm/h (Drizzle)</span>
                <span>65 mm/h (Heavy)</span>
                <span>160 mm/h (Extreme Cloudburst)</span>
              </div>
            </div>

            {/* Slider 2: Rainfall Duration */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-200 flex items-center space-x-1.5">
                  <Clock className="w-4 h-4 text-purple-400" />
                  <span>Storm Duration (T):</span>
                </span>
                <span className="font-mono font-bold text-purple-300 text-sm px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30">
                  {rainfallDuration} Minutes
                </span>
              </div>
              <input
                type="range"
                min="15"
                max="180"
                step="15"
                value={rainfallDuration}
                onChange={(e) => setRainfallDuration(Number(e.target.value))}
                className="w-full accent-purple-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>15 mins (Flash)</span>
                <span>60 mins (Standard)</span>
                <span>180 mins (Prolonged Deluge)</span>
              </div>
            </div>

            {/* Slider 3: Drainage Blockage Percentage */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-200 flex items-center space-x-1.5">
                  <AlertOctagon className="w-4 h-4 text-amber-400" />
                  <span>Micro-Culvert Silt Blockage:</span>
                </span>
                <span className="font-mono font-bold text-amber-300 text-sm px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                  {blockageLevel}% Choked
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="90"
                step="5"
                value={blockageLevel}
                onChange={(e) => setBlockageLevel(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0% (Clean Canals)</span>
                <span>45% (Partial Obstruction)</span>
                <span>90% (Critical Solid Waste)</span>
              </div>
            </div>

            {/* Slider 4: Base Drainage Capacity */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-200 flex items-center space-x-1.5">
                  <Gauge className="w-4 h-4 text-blue-400" />
                  <span>Drainage Design Base Capacity:</span>
                </span>
                <span className="font-mono font-bold text-blue-300 text-sm px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/30">
                  {drainageCapacity}% Design Rating
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="120"
                step="5"
                value={drainageCapacity}
                onChange={(e) => setDrainageCapacity(Number(e.target.value))}
                className="w-full accent-blue-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
            </div>

            {/* Slider 5: Sea Level / Tidal Surcharge Offset */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-200 flex items-center space-x-1.5">
                  <Waves className="w-4 h-4 text-emerald-400" />
                  <span>Tidal Outfall Backwater Surcharge:</span>
                </span>
                <span className="font-mono font-bold text-emerald-300 text-sm px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                  +{tideLevel} m MSL
                </span>
              </div>
              <input
                type="range"
                min="0.0"
                max="1.2"
                step="0.1"
                value={tideLevel}
                onChange={(e) => setTideLevel(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
            </div>
          </GlassCard>
        </div>

        {/* Right: Instant Hydrodynamic Impact Twin */}
        <div className="lg:col-span-6 space-y-4">
          <GlassCard glow danger={nowcastMetrics.riskLevel === 'Critical'} className="space-y-4 p-6">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <h3 className="text-sm font-black text-white uppercase tracking-wider">
                  REAL-TIME IMPACT TELEMETRY
                </h3>
              </div>
              <span className={\`text-xs font-mono font-bold px-2 py-0.5 rounded \${
                nowcastMetrics.riskLevel === 'Critical' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' :
                nowcastMetrics.riskLevel === 'High' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' :
                'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
              }\`}>
                {nowcastMetrics.riskLevel.toUpperCase()} RISK TIER
              </span>
            </div>

            {/* Primary Impact Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Flood Probability</div>
                <div className="text-3xl font-black font-mono text-rose-400 mt-1">{nowcastMetrics.floodProbability}%</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Calculated Surcharge Risk</div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Peak Inundation Depth</div>
                <div className="text-3xl font-black font-mono text-cyan-300 mt-1">{nowcastMetrics.predictedDepth} m</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Street Surface Depth</div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Drainage Saturation</div>
                <div className="text-2xl font-black font-mono text-amber-300 mt-1">{nowcastMetrics.drainageLoadPct}%</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Capacity Utilization</div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Lead Time to Peak</div>
                <div className="text-2xl font-black font-mono text-purple-300 mt-1">{nowcastMetrics.timeToPeakMinutes} mins</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Early Warning Window</div>
              </div>
            </div>

            {/* Runoff vs Capacity Bar */}
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-semibold">Urban Runoff Hydrodynamics:</span>
                <span className="font-mono text-cyan-300 font-bold">Inflow {nowcastMetrics.rawRunoffVolume} mm vs Eff. Cap {nowcastMetrics.effectiveCapacity}%</span>
              </div>
              <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden flex">
                <div 
                  className="bg-cyan-500 h-full transition-all duration-300"
                  style={{ width: \`\${Math.min(100, nowcastMetrics.effectiveCapacity)}%\` }}
                />
                <div 
                  className="bg-rose-500 h-full transition-all duration-300"
                  style={{ width: \`\${Math.max(0, 100 - nowcastMetrics.effectiveCapacity)}%\` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span className="text-cyan-400">■ Conduit Discharge Throughput</span>
                <span className="text-rose-400">■ Unmitigated Surface Surcharge</span>
              </div>
            </div>

            {/* Recommended Action Triggers */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => setIsEmergencyModalOpen(true)}
                className="py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-lg shadow-rose-950/80 flex items-center justify-center space-x-2 transition-all"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Trigger Scenario Warning</span>
              </button>

              <button
                onClick={() => setActiveTab('living-city')}
                className="py-3 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-bold shadow-lg shadow-cyan-950/80 flex items-center justify-center space-x-2 transition-all"
              >
                <span>View On Living Twin Map</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
`;

fs.writeFileSync('src/pages/WhatIfSimulator.jsx', content, 'utf8');
console.log('src/pages/WhatIfSimulator.jsx generated');
