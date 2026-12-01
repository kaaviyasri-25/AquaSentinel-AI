import React, { useState } from 'react';
import { useFloodSim } from '../../context/FloodSimulationContext';
import { AlertTriangle, X, ShieldAlert, PhoneCall, Navigation, Clock, Bell, Radio, CheckCircle2, MessageSquare } from 'lucide-react';
import AudioBroadcastPlayer from './AudioBroadcastPlayer';
import { TAMIL_ALERTS } from '../../data/aiModelPresets';

export default function EmergencyModal() {
  const { isEmergencyModalOpen, setIsEmergencyModalOpen, setActiveTab } = useFloodSim();
  const [activeTab, setActiveTabLocal] = useState('tamil');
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
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/40 flex items-start space-x-4">
            <ShieldAlert className="w-8 h-8 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-lg font-bold text-white">Ward 12 (Velachery West) Inundation Imminent</h3>
              <p className="text-sm text-rose-200/90 mt-1">
                Hydrodynamic nowcasting predicts severe waterlogging (0.8m - 1.1m depth) within <span className="font-bold underline text-white">24 minutes</span>. Rapid drainage surcharge detected across 100ft Bypass Road.
              </p>
            </div>
          </div>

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

          <div>
            <div className="text-xs font-semibold text-slate-300 mb-2 flex items-center justify-between">
              <span>MULTI-CHANNEL DISASTER BROADCAST:</span>
              <span className="text-[10px] text-cyan-400">Integrated Cap-Protocol</span>
            </div>
            <div className="flex border-b border-slate-800 space-x-2">
              <button
                onClick={() => setActiveTabLocal('tamil')}
                className={`px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors ${activeTab === 'tamil' ? 'bg-cyan-500/20 text-cyan-300 border-b-2 border-cyan-400' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Tamil Alert (தமிழ்)
              </button>
              <button
                onClick={() => setActiveTabLocal('sms')}
                className={`px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors ${activeTab === 'sms' ? 'bg-cyan-500/20 text-cyan-300 border-b-2 border-cyan-400' : 'text-slate-400 hover:text-slate-200'}`}
              >
                SMS Preview (CB-Cell)
              </button>
              <button
                onClick={() => setActiveTabLocal('push')}
                className={`px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors ${activeTab === 'push' ? 'bg-cyan-500/20 text-cyan-300 border-b-2 border-cyan-400' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Mobile Push
              </button>
              <button
                onClick={() => setActiveTabLocal('pa')}
                className={`px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors ${activeTab === 'pa' ? 'bg-cyan-500/20 text-cyan-300 border-b-2 border-cyan-400' : 'text-slate-400 hover:text-slate-200'}`}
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
