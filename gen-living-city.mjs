import fs from 'fs';

const content = `import React from 'react';
import { useFloodSim } from '../context/FloodSimulationContext';
import DigitalTwinMap from '../components/map/DigitalTwinMap';
import GlassCard from '../components/common/GlassCard';
import { 
  CloudRain, Droplets, ShieldAlert, Activity, ArrowRight, 
  AlertTriangle, Navigation, Clock, CheckCircle2, Zap, Sparkles 
} from 'lucide-react';
import { WARDS_DATA } from '../data/mockCityData';

export default function LivingCity() {
  const { 
    enteredCity, setEnteredCity, 
    rainfallIntensity, nowcastMetrics,
    selectedWard, setSelectedWard,
    setActiveTab, setIsEmergencyModalOpen 
  } = useFloodSim();

  if (!enteredCity) {
    return (
      <div className="relative min-h-[calc(100vh-120px)] flex items-center justify-center px-4 overflow-hidden">
        <div className="relative z-10 max-w-4xl text-center space-y-8 p-8 glass-panel-glow rounded-3xl border border-cyan-500/40 shadow-2xl backdrop-blur-2xl animate-fade-in">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Smart India Hackathon 2024 • Problem Statement 26085</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight">
            “A city is not just roads and buildings. <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-300 bg-clip-text text-transparent">
              It is a living network of water, people, and decisions.”
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            AquaSentinel AI couples hyper-local rainfall nowcasting with high-resolution drainage network hydraulics, predicting urban inundation up to 60 minutes before street-level accumulation.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setEnteredCity(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-base tracking-wide flex items-center justify-center space-x-3 shadow-xl shadow-cyan-500/30 transform hover:scale-105 transition-all"
            >
              <span>Enter Live City</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => {
                setEnteredCity(true);
                setActiveTab('what-if');
              }}
              className="w-full sm:w-auto px-6 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-cyan-300 font-bold text-sm border border-cyan-500/30 flex items-center justify-center space-x-2 transition-all"
            >
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>Launch What-If Simulator</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-800 text-left">
            <div className="p-3 rounded-lg bg-slate-950/40 border border-slate-800/80">
              <div className="text-xs font-bold text-cyan-300">Hydraulic Digital Twin</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Coupled 1D/2D hydrodynamic pipe-to-surface runoff simulation.</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-950/40 border border-slate-800/80">
              <div className="text-xs font-bold text-rose-300">Explainable AI Radar</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Instant multi-factor attribution & actionable municipal prescriptions.</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-950/40 border border-slate-800/80">
              <div className="text-xs font-bold text-emerald-300">Multi-Channel Safety</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Automated Tamil alerts, safe route routing & NDRF emergency dispatch.</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4 max-w-[1920px] mx-auto">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left Panel */}
        <div className="xl:col-span-3 space-y-4">
          <GlassCard glow className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-cyan-500/30">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="w-5 h-5 text-cyan-400" />
                <h2 className="text-xs font-black tracking-wider uppercase text-white">
                  LIVE URBAN FLOOD INTELLIGENCE
                </h2>
              </div>
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-br from-[#180918] to-[#0b102b] border border-rose-500/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 uppercase">Current Flood Risk</span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/40">
                  {nowcastMetrics.riskLevel.toUpperCase()}
                </span>
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="text-4xl font-black font-mono text-rose-400">{nowcastMetrics.floodProbability}%</span>
                <span className="text-xs text-slate-400">Inundation Probability</span>
              </div>
              <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500 transition-all duration-500"
                  style={{ width: \`\${nowcastMetrics.floodProbability}%\` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase flex items-center space-x-1">
                  <CloudRain className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Rainfall Intensity</span>
                </div>
                <div className="text-lg font-bold font-mono text-cyan-300 mt-1">{rainfallIntensity} mm/hr</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Heavy Monsoonal Shower</div>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-purple-400" />
                  <span>Next Prediction</span>
                </div>
                <div className="text-lg font-bold font-mono text-purple-300 mt-1">+{nowcastMetrics.timeToPeakMinutes} Mins</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Lead Warning Window</div>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase flex items-center space-x-1">
                  <Activity className="w-3.5 h-3.5 text-rose-400" />
                  <span>Drainage Load</span>
                </div>
                <div className="text-lg font-bold font-mono text-rose-400 mt-1">{nowcastMetrics.drainageLoadPct}%</div>
                <div className="text-[10px] text-rose-300/70 mt-0.5">Severe Surcharge</div>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase flex items-center space-x-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                  <span>Active Alerts</span>
                </div>
                <div className="text-lg font-bold font-mono text-amber-300 mt-1">4 Zones</div>
                <div className="text-[10px] text-amber-400/70 mt-0.5">Red Alert Broadcast</div>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">Critical Drainage Points:</div>
              <div className="space-y-1.5">
                {WARDS_DATA.map(ward => (
                  <button
                    key={ward.id}
                    onClick={() => setSelectedWard(ward)}
                    className={\`w-full text-left p-2.5 rounded-lg border text-xs flex items-center justify-between transition-all \${
                      selectedWard?.id === ward.id 
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' 
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
                    }\`}
                  >
                    <div>
                      <div className="font-semibold">{ward.name}</div>
                      <div className="text-[10px] text-slate-400">Load: {ward.drainageLoadPct}% | Elev: {ward.elevationM}m</div>
                    </div>
                    <span className={\`px-2 py-0.5 rounded text-[10px] font-mono font-bold \${
                      ward.id === 'ward-12' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' :
                      ward.baseRisk === 'High' ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'
                    }\`}>
                      {ward.id === 'ward-12' ? nowcastMetrics.riskLevel : ward.baseRisk}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Centre Map */}
        <div className="xl:col-span-6 h-[620px]">
          <DigitalTwinMap />
        </div>

        {/* Right Panel */}
        <div className="xl:col-span-3 space-y-4">
          <GlassCard glow className="space-y-4">
            <div className="flex items-center space-x-2 pb-2 border-b border-cyan-500/30">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <h2 className="text-xs font-black tracking-wider uppercase text-white">
                AI SITUATION BRIEFING
              </h2>
            </div>

            <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-xs text-cyan-100/90 leading-relaxed font-medium">
              "Heavy rainfall ({rainfallIntensity} mm/hr) coupled with 48% downstream canal siltation is rapidly increasing drainage backpressure in <span className="text-white font-bold underline">Ward 12 (Velachery)</span>. Flood probability is calculated at <span className="text-rose-400 font-bold">{nowcastMetrics.floodProbability}%</span> with road waterlogging starting within {nowcastMetrics.timeToPeakMinutes} minutes."
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between items-center py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Flood Probability:</span>
                <span className="font-mono font-bold text-rose-400 text-sm">{nowcastMetrics.floodProbability}% (Critical)</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Expected Water Depth:</span>
                <span className="font-mono font-bold text-cyan-300 text-sm">{nowcastMetrics.predictedDepth} meters</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Affected Corridors:</span>
                <span className="font-mono font-bold text-slate-200">100ft Bypass & Taramani Rd</span>
              </div>
              <div className="flex justify-between items-start py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Main Hydraulic Cause:</span>
                <span className="font-medium text-amber-300 text-right max-w-[180px] text-[11px]">
                  Runoff rate (88 m³/s) exceeds canal discharge limit (62 m³/s)
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-2">
              <div className="text-[11px] font-bold text-rose-300 uppercase tracking-wider flex items-center space-x-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                <span>Recommended Prescriptions</span>
              </div>
              <ul className="text-xs text-slate-300 space-y-1 pl-4 list-disc">
                <li>Trigger regional Tamil emergency SMS to Ward 12.</li>
                <li>Divert traffic off 100 Feet Bypass Road.</li>
                <li>Dispatch high-capacity suction super-sucker unit.</li>
                <li>Pre-activate Guru Nanak Stadium relief shelter.</li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => setIsEmergencyModalOpen(true)}
                className="py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-950/80 flex items-center justify-center space-x-1.5 transition-all"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Issue Alert</span>
              </button>

              <button
                onClick={() => setActiveTab('safe-route')}
                className="py-2.5 px-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-950/80 flex items-center justify-center space-x-1.5 transition-all"
              >
                <Navigation className="w-4 h-4 text-slate-950" />
                <span>Find Safe Route</span>
              </button>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Bottom Timeline */}
      <GlassCard className="space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              CLOSED-LOOP DISASTER RESPONSE TIMELINE
            </span>
          </div>
          <span className="text-[10px] text-cyan-400 font-mono">Interactive Stage Scrubber</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
          {[
            { step: "1. Rainfall Detected", desc: "Doppler + Gauges: 72mm/hr", tab: "what-if" },
            { step: "2. Drainage Overload", desc: "92% Canal saturation", tab: "drainage-twin" },
            { step: "3. Risk Predicted", desc: "86% Flood nowcast", tab: "risk-radar" },
            { step: "4. Alert Issued", desc: "Tamil Voice + Cell SMS", tab: "citizen-mode" },
            { step: "5. Safe Route", desc: "Bypass flooded 100ft road", tab: "safe-route" },
            { step: "6. Team Assigned", desc: "NDRF + Sucker Unit #4", tab: "command-center" },
          ].map((item, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(item.tab)}
              className="p-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-cyan-500/30 text-left transition-all group"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-cyan-300 group-hover:text-cyan-200">{item.step}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-[11px] text-slate-400 group-hover:text-slate-300">{item.desc}</div>
            </button>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
`;

fs.writeFileSync('src/pages/LivingCity.jsx', content, 'utf8');
console.log('src/pages/LivingCity.jsx generated');
