import fs from 'fs';

const content = `import React, { useState } from 'react';
import { useFloodSim } from '../context/FloodSimulationContext';
import GlassCard from '../components/common/GlassCard';
import { 
  Camera, Upload, Sparkles, CheckCircle2, AlertTriangle, 
  MapPin, Send, Trash2, ShieldCheck, ArrowRight 
} from 'lucide-react';
import { BLOCKAGE_DETECTION_SAMPLES } from '../data/aiModelPresets';

export default function BlockageVisionAI() {
  const { addMunicipalTask, setActiveTab } = useFloodSim();
  const [selectedSample, setSelectedSample] = useState(BLOCKAGE_DETECTION_SAMPLES[0]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [reportSubmitted, setReportSubmitted] = useState(false);

  // Custom Form state
  const [customLocation, setCustomLocation] = useState("Velachery 100ft Bypass Road Inflow");
  const [customCategory, setCustomCategory] = useState("Garbage and plastic debris");
  const [customNotes, setCustomNotes] = useState("Severe hydraulic throttling due to discarded plastic crates and polythene bags.");

  const handleSelectSample = (sample) => {
    setIsAnalyzing(true);
    setSelectedSample(sample);
    setCustomLocation(sample.location);
    setCustomCategory(sample.category);
    setReportSubmitted(false);
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 600);
  };

  const handleCreateWorkOrder = () => {
    addMunicipalTask({
      wardId: selectedSample.wardId,
      location: customLocation,
      issue: \`Vision AI Detected \${selectedSample.category} (\${selectedSample.blockageRatio}% Blockage)\`,
      priority: selectedSample.severity === 'Critical' ? 'Critical' : 'High',
      assignedTeam: "Drainage Wing Unit #4 (Super-Sucker)",
      etaMinutes: 20
    });
    setReportSubmitted(true);
  };

  return (
    <div className="p-4 space-y-6 max-w-[1920px] mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-3 border-b border-cyan-500/30">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
              COMPUTER VISION DEFECT DIAGNOSTICS
            </span>
            <span className="text-xs text-slate-400 font-mono">YOLOv9 + SegFormer Culvert Model</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            AI Drainage Blockage & Silt Detection
          </h1>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300">
            AI Model Accuracy: <span className="text-cyan-400 font-mono font-bold">96.4% mAP</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Upload/Sample Selector + Computer Vision Bounding Box View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Sample Image Picker & Upload */}
        <div className="lg:col-span-5 space-y-4">
          <GlassCard glow className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-cyan-500/30">
              <div className="flex items-center space-x-2">
                <Camera className="w-4 h-4 text-cyan-400" />
                <h3 className="text-xs font-black text-white uppercase tracking-wider">
                  SELECT FIELD INSPECTION FEED
                </h3>
              </div>
              <span className="text-[10px] text-cyan-400 font-mono">CCTV / Drone / Citizen</span>
            </div>

            {/* Presets Gallery */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-400">Sample Drone & IoT Cam Feeds:</div>
              <div className="grid grid-cols-1 gap-2">
                {BLOCKAGE_DETECTION_SAMPLES.map(sample => (
                  <button
                    key={sample.id}
                    onClick={() => handleSelectSample(sample)}
                    className={\`p-3 rounded-xl border text-left flex items-center space-x-3 transition-all \${
                      selectedSample.id === sample.id 
                        ? 'bg-cyan-500/20 border-cyan-400 ring-1 ring-cyan-400 shadow-md' 
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                    }\`}
                  >
                    <img 
                      src={sample.image} 
                      alt={sample.title} 
                      className="w-16 h-12 object-cover rounded-lg border border-slate-700 shrink-0" 
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-white truncate">{sample.title}</div>
                      <div className="text-[11px] text-slate-400 truncate">{sample.category}</div>
                      <div className="flex items-center space-x-2 text-[10px] font-mono mt-0.5">
                        <span className="text-rose-400 font-bold">{sample.severity} Severity</span>
                        <span className="text-cyan-300 font-bold">{sample.confidence}% Conf.</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Upload Area Mock */}
            <div className="p-4 rounded-xl border-2 border-dashed border-slate-700 bg-slate-950/40 text-center space-y-2 hover:border-cyan-500/50 transition-colors cursor-pointer">
              <Upload className="w-6 h-6 text-cyan-400 mx-auto" />
              <div className="text-xs font-bold text-slate-200">Upload Drainage Photo or Drone Orthomosaic</div>
              <div className="text-[10px] text-slate-400">Supports JPG, PNG, TIFF up to 25MB • Automated Geo-tagging</div>
            </div>
          </GlassCard>
        </div>

        {/* Right: Computer Vision Inference View & Work Order Generation */}
        <div className="lg:col-span-7 space-y-4">
          <GlassCard glow className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-cyan-500/30">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <h3 className="text-xs font-black text-white uppercase tracking-wider">
                  AI VISION DIAGNOSTIC RESULT
                </h3>
              </div>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                INFERENCE COMPLETE (14ms)
              </span>
            </div>

            {/* Image with Bounding Boxes */}
            <div className="relative w-full h-72 rounded-xl overflow-hidden border border-slate-800 bg-black flex items-center justify-center">
              <img 
                src={selectedSample.image} 
                alt="Analyzed stream" 
                className="w-full h-full object-cover opacity-85"
              />

              {/* Bounding Boxes Simulation */}
              {!isAnalyzing && selectedSample.detectionBoxes.map((box, i) => (
                <div
                  key={i}
                  className="absolute border-2 border-rose-500 bg-rose-500/20 rounded pointer-events-none animate-pulse-slow"
                  style={{
                    left: \`\${box.x}%\`,
                    top: \`\${box.y}%\`,
                    width: \`\${box.w}%\`,
                    height: \`\${box.h}%\`,
                  }}
                >
                  <span className="absolute -top-5 left-0 px-1.5 py-0.5 bg-rose-600 text-white text-[9px] font-mono font-bold rounded shadow">
                    {box.label} ({box.conf}%)
                  </span>
                </div>
              ))}

              {isAnalyzing && (
                <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center space-y-2">
                  <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                  <span className="text-xs font-mono text-cyan-300">Processing Neural Segmentation...</span>
                </div>
              )}
            </div>

            {/* Diagnostic Metrics Matrix */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase">AI Confidence</div>
                <div className="text-lg font-bold text-cyan-300 mt-0.5">{selectedSample.confidence}%</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase">Blockage Ratio</div>
                <div className="text-lg font-bold text-rose-400 mt-0.5">{selectedSample.blockageRatio}%</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase">Est. Silt Volume</div>
                <div className="text-lg font-bold text-amber-300 mt-0.5">{selectedSample.estimatedVolumeM3} m³</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase">Severity Tier</div>
                <div className="text-lg font-bold text-rose-400 mt-0.5">{selectedSample.severity}</div>
              </div>
            </div>

            {/* AI Prescriptive Action */}
            <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-500/30 space-y-1">
              <div className="text-xs font-bold text-cyan-300 flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>Recommended Action:</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{selectedSample.recommendedAction}</p>
            </div>

            {/* Work Order Submission */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={handleCreateWorkOrder}
                className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white font-bold text-xs shadow-lg shadow-rose-950/80 flex items-center justify-center space-x-2 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Generate Municipal De-Silting Work Order</span>
              </button>

              <button
                onClick={() => setActiveTab('command-center')}
                className="w-full sm:w-auto py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-xs border border-cyan-500/30 flex items-center justify-center space-x-2 transition-all"
              >
                <span>View Command Queue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {reportSubmitted && (
              <div className="p-3 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center space-x-2 animate-fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Work order dispatched to Municipal Command Centre! NDRF & Suction Truck Unit notified.</span>
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
`;

fs.writeFileSync('src/pages/BlockageVisionAI.jsx', content, 'utf8');
console.log('src/pages/BlockageVisionAI.jsx generated');
