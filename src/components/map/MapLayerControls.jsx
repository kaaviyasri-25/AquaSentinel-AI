import React from 'react';
import { useFloodSim } from '../../context/FloodSimulationContext';
import { CloudRain, Network, ShieldAlert, Cpu, AlertOctagon, Home, MapPin, ArrowRightLeft } from 'lucide-react';

export default function MapLayerControls() {
  const { layers, setLayers } = useFloodSim();

  const toggle = (key) => {
    setLayers(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const layerItems = [
    { key: 'rainfall', label: 'Rainfall Cloudburst', icon: CloudRain, color: 'text-cyan-400' },
    { key: 'drainage', label: 'Drainage Network', icon: Network, color: 'text-blue-400' },
    { key: 'floodRisk', label: 'Flood Risk Wards', icon: ShieldAlert, color: 'text-rose-400' },
    { key: 'waterFlow', label: 'Flow Vectors', icon: ArrowRightLeft, color: 'text-emerald-400' },
    { key: 'sensors', label: 'IoT Depth Sensors', icon: Cpu, color: 'text-amber-400' },
    { key: 'blockages', label: 'Blockage Hotspots', icon: AlertOctagon, color: 'text-rose-500' },
    { key: 'shelters', label: 'Shelters & Relief', icon: Home, color: 'text-emerald-400' },
  ];

  return (
    <div className="absolute top-4 left-4 z-20 glass-panel rounded-xl p-2.5 max-w-xs border border-cyan-500/30 shadow-xl backdrop-blur-md">
      <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
        <span>Active Twin Layers</span>
        <span className="text-[9px] text-cyan-400">Multi-Overlay</span>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {layerItems.map(item => {
          const Icon = item.icon;
          const active = layers[item.key];
          return (
            <button
              key={item.key}
              onClick={() => toggle(item.key)}
              className={`flex items-center space-x-1.5 px-2 py-1.5 rounded-lg text-xs font-medium transition-all text-left ${
                active 
                  ? 'bg-slate-800/90 text-white border border-cyan-500/40 shadow-sm' 
                  : 'bg-slate-900/40 text-slate-500 border border-slate-800 hover:text-slate-300'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${active ? item.color : 'text-slate-600'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
