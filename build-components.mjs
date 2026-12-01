import fs from 'fs';

// 1. GlassCard.jsx
const glassCard = `import React from 'react';

export default function GlassCard({ children, className = '', glow = false, danger = false, ...props }) {
  let baseClass = 'glass-panel rounded-xl p-4 transition-all duration-300';
  if (glow) baseClass = 'glass-panel-glow rounded-xl p-4 transition-all duration-300';
  if (danger) baseClass = 'glass-panel-danger rounded-xl p-4 transition-all duration-300';

  return (
    <div className={\`\${baseClass} \${className}\`} {...props}>
      {children}
    </div>
  );
}
`;
fs.writeFileSync('src/components/common/GlassCard.jsx', glassCard, 'utf8');

// 2. AudioBroadcastPlayer.jsx
const audioPlayer = `import React, { useState } from 'react';
import { Volume2, VolumeX, Play, Square, Radio } from 'lucide-react';

export default function AudioBroadcastPlayer({ text, language = "ta-IN", title = "Emergency Broadcast Voice" }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const speak = () => {
    if (!('speechSynthesis' in window)) {
      alert("Speech synthesis is not supported in this browser.");
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/80 border border-cyan-500/30">
      <div className="flex items-center space-x-3">
        <div className={\`w-8 h-8 rounded-full flex items-center justify-center \${isPlaying ? 'bg-rose-500/20 text-rose-400 animate-pulse' : 'bg-cyan-500/20 text-cyan-400'}\`}>
          <Radio className="w-4 h-4" />
        </div>
        <div>
          <div className="text-xs font-semibold text-slate-200">{title}</div>
          <div className="text-[10px] text-slate-400">{language === 'ta-IN' ? 'Tamil Regional Synthesizer' : 'English Warning Stream'}</div>
        </div>
      </div>
      <button
        onClick={speak}
        className={\`px-3 py-1.5 rounded text-xs font-medium flex items-center space-x-1.5 transition-all \${
          isPlaying 
            ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-900/50' 
            : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-900/40'
        }\`}
      >
        {isPlaying ? (
          <>
            <Square className="w-3.5 h-3.5 fill-current" />
            <span>Stop Audio</span>
          </>
        ) : (
          <>
            <Volume2 className="w-3.5 h-3.5" />
            <span>Play Audio Alert</span>
          </>
        )}
      </button>
    </div>
  );
}
`;
fs.writeFileSync('src/components/common/AudioBroadcastPlayer.jsx', audioPlayer, 'utf8');

// 3. EmergencyModal.jsx
const emergencyModal = `import React, { useState } from 'react';
import { useFloodSim } from '../../context/FloodSimulationContext';
import { AlertTriangle, X, ShieldAlert, PhoneCall, Navigation, Clock, Bell, Radio, CheckCircle2, MessageSquare } from 'lucide-react';
import AudioBroadcastPlayer from './AudioBroadcastPlayer';
import { TAMIL_ALERTS } from '../../data/aiModelPresets';

export default function EmergencyModal() {
  const { isEmergencyModalOpen, setIsEmergencyModalOpen, setActiveTab } = useFloodSim();
  const [activeTab, setActiveTabLocal] = useState('tamil'); // 'tamil' | 'sms' | 'push' | 'pa'
  const [acknowledged, setAcknowledged] = useState(false);

  if (!isEmergencyModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#180914] via-[#0d122b] to-[#080d24] border-2 border-rose-500 rounded-2xl shadow-2xl shadow-rose-950/80 overflow-hidden">
        {/* Top Hazard Bar */}
        <div className="bg-rose-600 px-6 py-3 flex items-center justify-between text-white font-bold">
          <div className="flex items-center space-x-2.5">
            <AlertTriangle className="w-6 h-6 animate-bounce" />
            <span className="tracking-wider text-sm md:text-base uppercase">CRITICAL FLOOD WARNING (LEVEL-4 RED ALERT)</span>
          </div>
          <button 
            onClick={() => setIsEmergencyModalOpen(false)}
            className="p-1 hover:bg-rose-700 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          {/* Urgency Highlight Banner */}
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/40 flex items-start space-x-4">
            <ShieldAlert className="w-8 h-8 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-lg font-bold text-white">Ward 12 (Velachery West) Inundation Imminent</h3>
              <p className="text-sm text-rose-200/90 mt-1">
                Hydrodynamic nowcasting predicts severe waterlogging (0.8m - 1.1m depth) within <span className="font-bold underline text-white">24 minutes</span>. Rapid drainage surcharge detected across 100ft Bypass Road.
              </p>
            </div>
          </div>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-700/60 text-center">
              <div className="text-[11px] text-slate-400 uppercase tracking-wider">Estimated Window</div>
              <div className="text-lg font-black text-rose-400 font-mono mt-0.5">24 MINS</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-700/60 text-center">
              <div className="text-[11px] text-slate-400 uppercase tracking-wider">Flood Probability</div>
              <div className="text-lg font-black text-rose-400 font-mono mt-0.5">86% CRITICAL</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-700/60 text-center">
              <div className="text-[11px] text-slate-400 uppercase tracking-wider">Safest Shelter</div>
              <div className="text-sm font-bold text-cyan-300 truncate mt-1">Guru Nanak Stadium</div>
            </div>
          </div>

          {/* Alert Delivery Channels Tabs */}
          <div>
            <div className="text-xs font-semibold text-slate-300 mb-2 flex items-center justify-between">
              <span>MULTI-CHANNEL DISASTER BROADCAST:</span>
              <span className="text-[10px] text-cyan-400">Integrated Cap-Protocol</span>
            </div>
            <div className="flex border-b border-slate-800 space-x-2">
              <button
                onClick={() => setActiveTabLocal('tamil')}
                className={\`px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors \${activeTab === 'tamil' ? 'bg-cyan-500/20 text-cyan-300 border-b-2 border-cyan-400' : 'text-slate-400 hover:text-slate-200'}\`}
              >
                Tamil Alert (தமிழ்)
              </button>
              <button
                onClick={() => setActiveTabLocal('sms')}
                className={\`px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors \${activeTab === 'sms' ? 'bg-cyan-500/20 text-cyan-300 border-b-2 border-cyan-400' : 'text-slate-400 hover:text-slate-200'}\`}
              >
                SMS Preview (CB-Cell)
              </button>
              <button
                onClick={() => setActiveTabLocal('push')}
                className={\`px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors \${activeTab === 'push' ? 'bg-cyan-500/20 text-cyan-300 border-b-2 border-cyan-400' : 'text-slate-400 hover:text-slate-200'}\`}
              >
                Mobile Push
              </button>
              <button
                onClick={() => setActiveTabLocal('pa')}
                className={\`px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors \${activeTab === 'pa' ? 'bg-cyan-500/20 text-cyan-300 border-b-2 border-cyan-400' : 'text-slate-400 hover:text-slate-200'}\`}
              >
                Public Announcement
              </button>
            </div>

            <div className="p-4 bg-slate-950/70 border border-slate-800/80 rounded-b-xl mt-0">
              {activeTab === 'tamil' && (
                <div className="space-y-3">
                  <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg text-amber-200 text-sm leading-relaxed font-medium">
                    "{TAMIL_ALERTS.criticalWarning}"
                  </div>
                  <AudioBroadcastPlayer text={TAMIL_ALERTS.criticalWarning} language="ta-IN" title="Tamil Emergency Voice Broadcast" />
                </div>
              )}

              {activeTab === 'sms' && (
                <div className="space-y-2">
                  <div className="p-3 bg-slate-900 border border-slate-700 rounded-lg font-mono text-xs text-slate-200 leading-relaxed">
                    [GOVT DISASTER CELL] URGENT: High flood risk in Ward 12 Velachery within 24m. Avoid 100ft bypass. Evacuate to Guru Nanak Shelter. Dial 1077 for boat rescue.
                  </div>
                  <div className="text-[10px] text-amber-400 italic">
                    * Prototype simulation: In production, feeds directly into Common Alerting Protocol (CAP) Cell Broadcast Gateway.
                  </div>
                </div>
              )}

              {activeTab === 'push' && (
                <div className="p-3 bg-rose-950/40 border border-rose-600/40 rounded-lg flex items-start space-x-3">
                  <Bell className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-rose-300">AquaSentinel AI • Critical Flash Flood Geo-Alert</div>
                    <div className="text-xs text-slate-300 mt-0.5">You are located in an active flood progression cone. Tap now to calculate your safest dry evacuation route.</div>
                  </div>
                </div>
              )}

              {activeTab === 'pa' && (
                <div className="space-y-2">
                  <div className="p-3 bg-cyan-950/30 border border-cyan-500/30 rounded-lg text-xs text-cyan-200">
                    📢 Municipal Siren Network [Node 12-B] activated. High-frequency acoustic sirens looping: 3-min continuous cycle with Tamil/English automated voice guidance.
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => {
                setIsEmergencyModalOpen(false);
                setActiveTab('safe-route');
              }}
              className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/30 transition-all"
            >
              <Navigation className="w-4 h-4 text-slate-950" />
              <span>Lock & View Safe Evacuation Route</span>
            </button>

            <button
              onClick={() => {
                setAcknowledged(true);
                setTimeout(() => setIsEmergencyModalOpen(false), 800);
              }}
              className="py-3 px-5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm flex items-center justify-center space-x-2 border border-slate-600 transition-all"
            >
              {acknowledged ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Acknowledged</span>
                </>
              ) : (
                <span>Acknowledge Warning</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
`;
fs.writeFileSync('src/components/common/EmergencyModal.jsx', emergencyModal, 'utf8');

// 4. SihDemoTourModal.jsx
const sihDemoTour = `import React from 'react';
import { useFloodSim } from '../../context/FloodSimulationContext';
import { Sparkles, ChevronRight, ChevronLeft, X, Play, CheckCircle } from 'lucide-react';

const TOUR_STEPS = [
  {
    title: "1. Living City Digital Twin",
    tab: "living-city",
    description: "Welcome to AquaSentinel AI. Witness the living urban digital twin connecting rainfall, drainage hydrology, IoT sensors, and citizen safety.",
    action: "Observe animated rainfall particles, water-flow vectors, and Ward 12 risk status."
  },
  {
    title: "2. What-If Simulator",
    tab: "what-if",
    description: "'Change the Rain. See the Risk.' Adjust rainfall intensity from 20 mm/hr to 70 mm/hr and simulate 60% drainage silt blockage.",
    action: "Watch dynamic runoff expand flood boundaries and increase drainage saturation in real time."
  },
  {
    title: "3. AI Risk Radar & Explainability",
    tab: "risk-radar",
    description: "Inspect the 360° AI Risk Radar showing 86% Critical Flood Risk with complete Explainable AI (XAI) attribution factor breakdown.",
    action: "Review why Ward 12 is vulnerable and inspect prescriptive AI action items."
  },
  {
    title: "4. Drainage Digital Twin",
    tab: "drainage-twin",
    description: "Explore the live hydraulic schematic of arterial canals, sub-drains, culverts, and interactive pumping station controls.",
    action: "Toggle Sluice Pump #4 to relieve downstream backwater."
  },
  {
    title: "5. AI Drainage Blockage Vision",
    tab: "blockage-vision",
    description: "Analyze drainage field images with Computer Vision defect detection (garbage, silt, broken manholes) and 1-click work order creation.",
    action: "Test sample image classification with 94.8% AI confidence."
  },
  {
    title: "6. Safe Route Intelligence",
    tab: "safe-route",
    description: "Compare the direct flooded route against the AI-optimized Safe Evacuation Route bypassing 3 severe inundation zones.",
    action: "View elevation profiles and turn-by-turn flood-safe directions."
  },
  {
    title: "7. Citizen Emergency Mode",
    tab: "citizen-mode",
    description: "Switch to mobile-first panic-resistant citizen interface with 'My Safety Status', 1-tap SOS rescue, shelter finder, and Tamil alerts.",
    action: "Test Tamil synthetic audio broadcast and 1-tap SOS."
  },
  {
    title: "8. Municipal Command Centre",
    tab: "command-center",
    description: "Government officer disaster dashboard: manage high-risk wards, dispatch NDRF/Quick Response teams, and track shelter occupancy.",
    action: "Assign response teams and update task resolution status."
  },
  {
    title: "9. Historical Flood Replay",
    tab: "flood-replay",
    description: "Scrub through historical flood timeline (Cyclone Michaung) and view the side-by-side 'Without AI' vs 'With AquaSentinel AI' impact analysis.",
    action: "Demonstrate 3.4 hrs earlier warning and 78% reduced exposure."
  },
  {
    title: "10. Analytics & Decision Intelligence",
    tab: "analytics",
    description: "Comprehensive predictive analytics, model accuracy curves (93.8%), ward vulnerability indices, and economic loss mitigation metrics.",
    action: "Conclude presentation with SIH Problem Statement 26085 solution summary."
  }
];

export default function SihDemoTourModal() {
  const { isDemoTourActive, setIsDemoTourActive, demoTourStep, setDemoTourStep, setActiveTab, setEnteredCity } = useFloodSim();

  if (!isDemoTourActive) return null;

  const currentStep = TOUR_STEPS[demoTourStep];

  const handleNext = () => {
    if (demoTourStep < TOUR_STEPS.length - 1) {
      const nextIdx = demoTourStep + 1;
      setDemoTourStep(nextIdx);
      setActiveTab(TOUR_STEPS[nextIdx].tab);
      setEnteredCity(true);
    } else {
      setIsDemoTourActive(false);
    }
  };

  const handlePrev = () => {
    if (demoTourStep > 0) {
      const prevIdx = demoTourStep - 1;
      setDemoTourStep(prevIdx);
      setActiveTab(TOUR_STEPS[prevIdx].tab);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 bg-gradient-to-br from-[#0c1334] to-[#070b1e] border-2 border-cyan-400 rounded-2xl shadow-2xl shadow-cyan-950/90 p-5 animate-slide-up">
      <div className="flex items-center justify-between pb-3 border-b border-cyan-500/30">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-300">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider">SIH 26085 DEMO WALKTHROUGH</span>
        </div>
        <button
          onClick={() => setIsDemoTourActive(false)}
          className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="py-4 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-white">{currentStep.title}</h4>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-semibold">
            {demoTourStep + 1} / {TOUR_STEPS.length}
          </span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">{currentStep.description}</p>
        <div className="p-2.5 rounded-lg bg-cyan-950/40 border border-cyan-500/20 text-[11px] text-cyan-200">
          <span className="font-bold text-cyan-400">Judge Prompt: </span>{currentStep.action}
        </div>
      </div>

      <div className="flex items-center justify-between pt-2">
        <button
          onClick={handlePrev}
          disabled={demoTourStep === 0}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 disabled:opacity-40 flex items-center space-x-1"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>

        <button
          onClick={handleNext}
          className="px-4 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center space-x-1 shadow-md shadow-cyan-500/40"
        >
          <span>{demoTourStep === TOUR_STEPS.length - 1 ? "Finish Tour" : "Next Step"}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
`;
fs.writeFileSync('src/components/common/SihDemoTourModal.jsx', sihDemoTour, 'utf8');

console.log('build-components.mjs completed');
`;

fs.writeFileSync('build-components.mjs', glassCard, 'utf8');
console.log('build-components written');
