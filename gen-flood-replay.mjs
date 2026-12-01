import fs from 'fs';

const content = `import React, { useState, useEffect } from 'react';
import { useFloodSim } from '../context/FloodSimulationContext';
import GlassCard from '../components/common/GlassCard';
import { 
  History, Play, Pause, RotateCcw, AlertTriangle, 
  CloudRain, Droplets, ShieldCheck, CheckCircle2, ArrowRight, Clock 
} from 'lucide-react';
import { HISTORICAL_EVENTS } from '../data/mockCityData';

const TIMELINE_STEPS = [
  {
    hour: "00:00",
    label: "Storm Inception",
    rainfallMm: 22,
    drainLoad: 32,
    status: "Rainfall detected across coastal radar. Canals absorbing initial discharge.",
    risk: "Low"
  },
  {
    hour: "01:30",
    label: "Cloudburst Escalation",
    rainfallMm: 68,
    drainLoad: 65,
    status: "Precipitation intensifies over Velachery & T. Nagar. Surcharge beginning in micro-culverts.",
    risk: "Moderate"
  },
  {
    hour: "02:45",
    label: "Drainage Saturation Chokepoints",
    rainfallMm: 95,
    drainLoad: 88,
    status: "Buckingham Canal reaches hydraulic capacity. Backwater effects propagate upstream.",
    risk: "High"
  },
  {
    hour: "03:30",
    label: "Peak Inundation & Street Ingress",
    rainfallMm: 125,
    drainLoad: 98,
    status: "Severe street flooding across 100ft Bypass Road. Water depth reaches 0.85m.",
    risk: "Critical"
  },
  {
    hour: "04:15",
    label: "Automated AI Broadcast & Evacuation",
    rainfallMm: 80,
    drainLoad: 92,
    status: "Tamil SMS broadcast delivered. Guru Nanak Shelter activated; safe detours navigated.",
    risk: "Critical Mitigation"
  },
  {
    hour: "06:00",
    label: "SCADA Pumping & Silt Clearance",
    rainfallMm: 35,
    drainLoad: 60,
    status: "De-silting suction trucks restore canal flow. Street inundation drains within 45 mins.",
    risk: "Controlled"
  }
];

export default function FloodReplay() {
  const [selectedEvent, setSelectedEvent] = useState(HISTORICAL_EVENTS[0]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentStepIndex(prev => {
          if (prev >= TIMELINE_STEPS.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 2400);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const activeStep = TIMELINE_STEPS[currentStepIndex];

  return (
    <div className="p-4 space-y-6 max-w-[1920px] mx-auto">
      {/* Title */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-3 border-b border-cyan-500/30">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
              HISTORICAL CALIBRATION & REPLAY TWIN
            </span>
            <span className="text-xs text-slate-400 font-mono">Event: {selectedEvent.name}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            “Replay the Flood. Understand the Impact.”
          </h1>
        </div>

        <div className="flex items-center space-x-2">
          {HISTORICAL_EVENTS.map(evt => (
            <button
              key={evt.id}
              onClick={() => {
                setSelectedEvent(evt);
                setCurrentStepIndex(0);
                setIsPlaying(false);
              }}
              className={\`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all \${
                selectedEvent.id === evt.id ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
              }\`}
            >
              {evt.name.split(' (')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Replay Scrubber Controls */}
      <GlassCard glow className="space-y-5 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-lg shadow-cyan-500/40 transition-all flex items-center space-x-2 text-xs"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
              <span>{isPlaying ? 'Pause Replay' : 'Play Scenario Replay'}</span>
            </button>

            <button
              onClick={() => {
                setCurrentStepIndex(0);
                setIsPlaying(false);
              }}
              className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center space-x-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>

          <div className="text-right font-mono">
            <div className="text-[10px] text-slate-400 uppercase">Simulated Storm Time</div>
            <div className="text-xl font-black text-cyan-300">T + {activeStep.hour} HRS</div>
          </div>
        </div>

        {/* Scrubber Timeline Bar */}
        <div className="space-y-2">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
            {TIMELINE_STEPS.map((step, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentStepIndex(idx);
                  setIsPlaying(false);
                }}
                className={\`p-3 rounded-xl border text-left transition-all \${
                  currentStepIndex === idx 
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 ring-1 ring-cyan-400 scale-[1.02]' 
                    : idx < currentStepIndex 
                    ? 'bg-slate-900/80 border-slate-700 text-slate-300' 
                    : 'bg-slate-950/40 border-slate-800 text-slate-500'
                }\`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                  <span>{step.hour}</span>
                  {idx <= currentStepIndex && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <div className="text-xs font-semibold mt-1 truncate text-white">{step.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Current Replay State Detail */}
        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-8 space-y-1">
            <div className="text-xs font-bold text-cyan-400 font-mono uppercase tracking-wider">
              {activeStep.label} (Hour {activeStep.hour})
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">{activeStep.status}</p>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-2 text-center text-xs font-mono">
            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-700">
              <div className="text-[10px] text-slate-400">Rain Intensity</div>
              <div className="text-base font-bold text-cyan-300">{activeStep.rainfallMm} mm/h</div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-700">
              <div className="text-[10px] text-slate-400">Canal Load</div>
              <div className="text-base font-bold text-rose-400">{activeStep.drainLoad}%</div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Side-by-Side Impact Analysis: Without AI vs With AquaSentinel AI */}
      <GlassCard className="space-y-4">
        <div className="flex items-center space-x-2 pb-2 border-b border-cyan-500/30">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <h3 className="text-sm font-black text-white uppercase tracking-wider">
            QUANTIFIED DISASTER REDUCTION: TRADITIONAL RESPONSE VS AQUASENTINEL AI
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Without AI */}
          <div className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/40 space-y-3">
            <div className="flex items-center justify-between text-rose-300 font-bold uppercase pb-2 border-b border-rose-500/30">
              <span>Conventional Manual Response (Without AI)</span>
              <span className="text-[10px] font-mono">Legacy Protocol</span>
            </div>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-start space-x-2">
                <span className="text-rose-400 font-bold">✕</span>
                <span><b>Delayed Alert:</b> Warnings issued only after flood water reaches 0.5m on roads (+3.5 hr lag).</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-rose-400 font-bold">✕</span>
                <span><b>Reactive De-silting:</b> Chokepoints inspected manually only when drains overflow.</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-rose-400 font-bold">✕</span>
                <span><b>Vehicle Entrapment:</b> Citizens unknowingly drive into inundated 100ft bypass.</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-rose-400 font-bold">✕</span>
                <span><b>Economic Exposure:</b> ₹480 Crores estimated infrastructure & vehicle damage.</span>
              </li>
            </ul>
          </div>

          {/* With AquaSentinel AI */}
          <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/40 space-y-3">
            <div className="flex items-center justify-between text-emerald-300 font-bold uppercase pb-2 border-b border-emerald-500/30">
              <span>With AquaSentinel AI Living Digital Twin</span>
              <span className="text-[10px] font-mono text-emerald-400 font-bold">Nowcasting Engine</span>
            </div>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-start space-x-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span><b>45-min Early Warning:</b> Predictive nowcasting alerted citizens before water accumulation.</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span><b>Proactive Silt Clearing:</b> Suction trucks pre-dispatched 2 hours prior to storm peak.</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span><b>Zero Stranded Casualties:</b> Safe detour routes guided traffic to elevated bridges.</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span><b>78% Reduced Damage:</b> Saved ₹370+ Crores through timely floodgate & shelter coordination.</span>
              </li>
            </ul>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
`;

fs.writeFileSync('src/pages/FloodReplay.jsx', content, 'utf8');
console.log('src/pages/FloodReplay.jsx generated');
