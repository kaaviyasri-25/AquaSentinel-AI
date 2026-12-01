import React, { useState } from 'react';
import { useFloodSim } from '../../context/FloodSimulationContext';
import { 
  ShieldAlert, Activity, MapPin, Bell, User, Sparkles, 
  AlertTriangle, Radio, HelpCircle, CheckCircle2, ChevronDown 
} from 'lucide-react';

export default function Navbar() {
  const { 
    userRole, setUserRole, 
    isEmergencyModalOpen, setIsEmergencyModalOpen,
    isDemoTourActive, setIsDemoTourActive, setDemoTourStep,
    nowcastMetrics, setEnteredCity, setActiveTab 
  } = useFloodSim();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const startDemoTour = () => {
    setIsDemoTourActive(true);
    setDemoTourStep(0);
    setEnteredCity(true);
    setActiveTab('living-city');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070b1c]/90 backdrop-blur-xl border-b border-[#1e295d] px-4 py-2.5">
      <div className="max-w-[1920px] mx-auto flex items-center justify-between gap-4">
        {/* Left: Brand & Tagline */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('living-city')}>
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-emerald-400 p-[2px] shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-[#070c22] rounded-[10px] flex items-center justify-center">
                <ShieldAlert className="w-5 h-5 text-cyan-400 animate-pulse-slow" />
              </div>
            </div>
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-black tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
                AquaSentinel AI
              </span>
              <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                SIH 26085
              </span>
            </div>
            <p className="text-[11px] font-medium text-slate-400 italic">
              "See the flood before the city feels it."
            </p>
          </div>
        </div>

        {/* Center: System Telemetry Status Pill */}
        <div className="hidden lg:flex items-center space-x-3 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 shadow-inner">
          <div className="flex items-center space-x-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono text-emerald-400 font-semibold">
              NOWCASTING ACTIVE (99.8% FIDELITY)
            </span>
          </div>
          <span className="text-slate-600">|</span>
          <div className="flex items-center space-x-1.5 text-xs text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>Chennai Metropolitan Basin</span>
          </div>
          <span className="text-slate-600">|</span>
          <div className="flex items-center space-x-1.5 text-xs">
            <span className="text-slate-400">Flood Threat:</span>
            <span className={`font-bold font-mono px-2 py-0.5 rounded text-[11px] ${
              nowcastMetrics.riskLevel === 'Critical' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' :
              nowcastMetrics.riskLevel === 'High' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' :
              'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
            }`}>
              {nowcastMetrics.riskLevel.toUpperCase()} ({nowcastMetrics.floodProbability}%)
            </span>
          </div>
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center space-x-3">
          {/* SIH Hackathon Demo Tour Guide Button */}
          <button
            onClick={startDemoTour}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md shadow-purple-900/40 transition-all transform hover:scale-[1.02]"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin" />
            <span>SIH 3-Min Pitch Tour</span>
          </button>

          {/* Emergency Alert Trigger Button */}
          <button
            onClick={() => setIsEmergencyModalOpen(true)}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-lg shadow-rose-950/80 animate-pulse transition-all"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span className="hidden md:inline">EMERGENCY ALERT</span>
            <span className="md:hidden">SOS</span>
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-slate-700/80 transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400"></span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-[#0d1433] border border-cyan-500/30 rounded-xl shadow-2xl p-3 z-50 space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="text-xs font-bold text-white">Active System Alerts (3)</span>
                  <span className="text-[10px] text-cyan-400">Live Telemetry</span>
                </div>
                <div className="space-y-1.5 text-xs">
                  <div className="p-2 rounded bg-rose-950/30 border border-rose-500/30 text-rose-200">
                    ⚠️ <b>Ward 12 Surcharge:</b> Inflow exceeding canal cross-section by 42%.
                  </div>
                  <div className="p-2 rounded bg-amber-950/30 border border-amber-500/30 text-amber-200">
                    🟡 <b>Sensor VLC-01:</b> Water level rose 0.3m in 15 mins.
                  </div>
                  <div className="p-2 rounded bg-cyan-950/30 border border-cyan-500/30 text-cyan-200">
                    ℹ️ <b>Pump #4 Engaged:</b> Velachery Sluice operating at 100%.
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Role Switcher (Municipal Officer vs Citizen Demo) */}
          <div className="relative">
            <button
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-cyan-500/40 hover:border-cyan-400 text-xs font-semibold text-cyan-300 transition-all"
            >
              <User className="w-3.5 h-3.5 text-cyan-400" />
              <span>{userRole === 'officer' ? 'Municipal Officer' : 'Citizen Mode'}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showRoleMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-[#0d1433] border border-slate-700 rounded-xl shadow-2xl p-1.5 z-50 space-y-1">
                <button
                  onClick={() => {
                    setUserRole('officer');
                    setShowRoleMenu(false);
                    setActiveTab('command-center');
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between ${userRole === 'officer' ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-300 hover:bg-slate-800'}`}
                >
                  <span>Municipal Officer</span>
                  {userRole === 'officer' && <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />}
                </button>
                <button
                  onClick={() => {
                    setUserRole('citizen');
                    setShowRoleMenu(false);
                    setActiveTab('citizen-mode');
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between ${userRole === 'citizen' ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-300 hover:bg-slate-800'}`}
                >
                  <span>Citizen Mode</span>
                  {userRole === 'citizen' && <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
