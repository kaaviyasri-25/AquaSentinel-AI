import React from 'react';
import { useFloodSim } from '../../context/FloodSimulationContext';
import { Sparkles, ChevronRight, ChevronLeft, X } from 'lucide-react';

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
