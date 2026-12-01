import React from 'react';
import { useFloodSim } from '../../context/FloodSimulationContext';
import { 
  Globe, Radar, Network, Sliders, Navigation2, 
  Smartphone, Shield, History, Camera, BarChart3 
} from 'lucide-react';

const TABS = [
  { id: 'living-city', label: 'Living City', icon: Globe, badge: 'Twin' },
  { id: 'risk-radar', label: 'AI Risk Radar', icon: Radar, badge: '86%' },
  { id: 'drainage-twin', label: 'Drainage Digital Twin', icon: Network },
  { id: 'what-if', label: 'What-If Simulator', icon: Sliders, badge: 'Sim' },
  { id: 'safe-route', label: 'Safe Route Intelligence', icon: Navigation2 },
  { id: 'citizen-mode', label: 'Citizen Emergency', icon: Smartphone },
  { id: 'command-center', label: 'Command Centre', icon: Shield, badge: 'Live' },
  { id: 'blockage-vision', label: 'AI Blockage Vision', icon: Camera },
  { id: 'flood-replay', label: 'Flood Replay', icon: History },
  { id: 'analytics', label: 'Analytics & Insights', icon: BarChart3 },
];

export default function TabNav() {
  const { activeTab, setActiveTab } = useFloodSim();

  return (
    <nav className="w-full bg-[#080d22]/95 border-b border-[#1b2656] px-2 py-1 overflow-x-auto scrollbar-none">
      <div className="flex items-center space-x-1 min-w-max">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all duration-200 relative ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400 animate-pulse' : 'text-slate-500'}`} />
              <span>{tab.label}</span>
              {tab.badge && (
                <span className={`px-1.5 py-0.2 text-[9px] font-mono rounded font-bold uppercase ${
                  tab.badge === '86%' ? 'bg-rose-500/30 text-rose-300 border border-rose-500/50' :
                  tab.badge === 'Live' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                  'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                }`}>
                  {tab.badge}
                </span>
              )}
              {isActive && (
                <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-cyan-400 rounded-full shadow-glow-cyan" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
