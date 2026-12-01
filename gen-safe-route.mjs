import fs from 'fs';

const content = `import React, { useState } from 'react';
import { useFloodSim } from '../context/FloodSimulationContext';
import GlassCard from '../components/common/GlassCard';
import { 
  Navigation2, AlertTriangle, ShieldCheck, MapPin, 
  ArrowRight, CheckCircle2, Clock, Car, Bike, Truck, Sparkles 
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function SafeRouteIntelligence() {
  const { nowcastMetrics, setActiveTab } = useFloodSim();

  const [origin, setOrigin] = useState("Velachery Main Road, Dhandeeswaram");
  const [destination, setDestination] = useState("Guru Nanak College Indoor Stadium Shelter");
  const [travelMode, setTravelMode] = useState("car"); // 'car' | 'bike' | 'emergency'
  const [selectedRoute, setSelectedRoute] = useState("route-b"); // 'route-a' | 'route-b' | 'route-c'

  // Route Options Data
  const ROUTES = {
    "route-a": {
      id: "route-a",
      name: "Route A: Direct 100ft Bypass",
      type: "Fastest (Direct)",
      distanceKm: 2.8,
      durationMins: 9,
      riskLevel: "Critical Risk",
      riskColor: "text-rose-400 border-rose-500/50 bg-rose-950/20",
      avoidedZones: 0,
      safetyScore: 28,
      waterDepthMaxM: 0.85,
      isRecommended: false,
      warning: "Traverses flooded 100ft road. High vehicle stalling & hydraulic trapping risk.",
      elevationData: [
        { dist: "0.0", elev: 4.8, depth: 0.0 },
        { dist: "0.8", elev: 2.2, depth: 0.85 },
        { dist: "1.6", elev: 2.5, depth: 0.70 },
        { dist: "2.8", elev: 8.2, depth: 0.0 }
      ],
      turns: [
        "Start at Dhandeeswaram Main Rd",
        "Turn right onto 100ft Bypass Rd (WARNING: 0.85m Waterlogging)",
        "Pass Vijayanagar Junction (Severe Inundation)",
        "Arrive at Guru Nanak Relief Shelter"
      ]
    },
    "route-b": {
      id: "route-b",
      name: "Route B: High-Elevation Ridge Detour",
      type: "Safest (AI Flood-Avoidance)",
      distanceKm: 4.2,
      durationMins: 12,
      riskLevel: "Low Risk (Safe)",
      riskColor: "text-emerald-300 border-emerald-500/50 bg-emerald-950/30",
      avoidedZones: 3,
      safetyScore: 96,
      waterDepthMaxM: 0.05,
      isRecommended: true,
      warning: "Optimal dry corridor. Bypasses 3 flooded zones via Taramani Link Upper Ridge.",
      elevationData: [
        { dist: "0.0", elev: 4.8, depth: 0.0 },
        { dist: "1.2", elev: 6.5, depth: 0.0 },
        { dist: "2.8", elev: 7.8, depth: 0.0 },
        { dist: "4.2", elev: 8.5, depth: 0.0 }
      ],
      turns: [
        "Start at Dhandeeswaram Main Rd",
        "Turn left onto Gandhi Road (Clear & Dry)",
        "Take Taramani Link High Ridge Flyover (Elevated +7.8m)",
        "Enter Velachery North Elevated Road",
        "Safely arrive at Guru Nanak Stadium Relief Hub"
      ]
    },
    "route-c": {
      id: "route-c",
      name: "Route C: Heavy NDRF Evacuation Corridor",
      type: "Emergency Logistics Route",
      distanceKm: 4.9,
      durationMins: 15,
      riskLevel: "Moderate (Heavy Vehicles Only)",
      riskColor: "text-amber-300 border-amber-500/50 bg-amber-950/20",
      avoidedZones: 2,
      safetyScore: 78,
      waterDepthMaxM: 0.30,
      isRecommended: false,
      warning: "Reserved for high-clearance rescue trucks, pump trailers, and ambulances.",
      elevationData: [
        { dist: "0.0", elev: 4.8, depth: 0.0 },
        { dist: "1.5", elev: 5.2, depth: 0.15 },
        { dist: "3.2", elev: 4.9, depth: 0.30 },
        { dist: "4.9", elev: 8.5, depth: 0.0 }
      ],
      turns: [
        "Dedicated emergency vehicle lane via Bypass Outer Arc",
        "Traverse controlled checkpoint Alpha",
        "Arrive at Disaster Response Base 4"
      ]
    }
  };

  const currentRoute = ROUTES[selectedRoute];

  return (
    <div className="p-4 space-y-6 max-w-[1920px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-3 border-b border-cyan-500/30">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
              TERRAIN & DRAINAGE AWARE ROUTING ENGINE
            </span>
            <span className="text-xs text-slate-400 font-mono">Real-time Flood Bypass</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Safe Route Intelligence & Evacuation Navigation
          </h1>
        </div>

        {/* Travel Mode Switcher */}
        <div className="flex items-center space-x-2 p-1 rounded-xl bg-slate-900 border border-slate-700">
          <button
            onClick={() => setTravelMode('car')}
            className={\`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all \${travelMode === 'car' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}\`}
          >
            <Car className="w-3.5 h-3.5" />
            <span>Sedan / 4-Wheeler</span>
          </button>
          <button
            onClick={() => setTravelMode('bike')}
            className={\`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all \${travelMode === 'bike' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}\`}
          >
            <Bike className="w-3.5 h-3.5" />
            <span>2-Wheeler / Pedestrian</span>
          </button>
          <button
            onClick={() => setTravelMode('emergency')}
            className={\`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all \${travelMode === 'emergency' ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-white'}\`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>NDRF / Rescue Unit</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Origin/Dest + 3 Route Cards + Elevation Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Waypoints & Route Selector */}
        <div className="lg:col-span-5 space-y-4">
          <GlassCard glow className="space-y-4">
            <div className="space-y-3">
              <div>
                <label className="text-[10px] text-slate-400 uppercase font-semibold">Origin / Current GPS Position</label>
                <div className="flex items-center space-x-2 p-2.5 rounded-lg bg-slate-900/90 border border-slate-700 mt-1">
                  <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full bg-transparent text-xs text-slate-100 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 uppercase font-semibold">Safe Destination / Emergency Shelter</label>
                <div className="flex items-center space-x-2 p-2.5 rounded-lg bg-slate-900/90 border border-slate-700 mt-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full bg-transparent text-xs text-slate-100 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* 3 Selectable Route Options */}
            <div className="space-y-2.5 pt-2">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">Computed Multi-Path Options:</div>

              {Object.values(ROUTES).map((route) => {
                const isSelected = selectedRoute === route.id;
                return (
                  <button
                    key={route.id}
                    onClick={() => setSelectedRoute(route.id)}
                    className={\`w-full text-left p-3.5 rounded-xl border transition-all relative \${route.riskColor} \${
                      isSelected ? 'ring-2 ring-cyan-400 shadow-lg scale-[1.01]' : 'opacity-80 hover:opacity-100'
                    }\`}
                  >
                    {route.isRecommended && (
                      <span className="absolute top-2.5 right-3 px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500 text-slate-950 uppercase tracking-wider">
                        Recommended
                      </span>
                    )}
                    <div className="font-bold text-xs text-white">{route.name}</div>
                    <div className="text-[11px] text-slate-400">{route.type}</div>

                    <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-slate-800 text-[11px] font-mono">
                      <div>
                        <span className="text-slate-500 block text-[9px]">DISTANCE</span>
                        <span className="font-bold text-slate-200">{route.distanceKm} km</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[9px]">EST. TIME</span>
                        <span className="font-bold text-cyan-300">{route.durationMins} mins</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[9px]">AVOIDED ZONES</span>
                        <span className="font-bold text-emerald-400">{route.avoidedZones} Safe</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </GlassCard>
        </div>

        {/* Right: Selected Route Detail & Elevation / Water Depth Cross Section */}
        <div className="lg:col-span-7 space-y-4">
          <GlassCard glow className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-cyan-500/30">
              <div>
                <h3 className="text-base font-bold text-white">{currentRoute.name}</h3>
                <span className="text-xs text-slate-400 font-mono">Safety Score: {currentRoute.safetyScore}/100</span>
              </div>
              <span className={\`px-3 py-1 rounded-lg text-xs font-mono font-bold uppercase \${
                currentRoute.isRecommended ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' :
                currentRoute.riskLevel.includes('Critical') ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' :
                'bg-amber-500/20 text-amber-400 border border-amber-500/40'
              }\`}>
                {currentRoute.riskLevel}
              </span>
            </div>

            {/* Warning / Advisory Notice */}
            <div className={\`p-3.5 rounded-xl border flex items-start space-x-3 text-xs \${
              currentRoute.isRecommended ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200' :
              currentRoute.riskLevel.includes('Critical') ? 'bg-rose-950/40 border-rose-500/40 text-rose-200' :
              'bg-amber-950/40 border-amber-500/40 text-amber-200'
            }\`}>
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <b>Route Advisory:</b> {currentRoute.warning}
              </div>
            </div>

            {/* Route Elevation & Water Depth Profile Chart */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-300 uppercase tracking-wider">Topographic Elevation vs Water Accumulation Profile</span>
                <span className="text-slate-400 font-mono text-[10px]">Max Inundation Depth: {currentRoute.waterDepthMaxM}m</span>
              </div>

              <div className="h-44 w-full bg-[#070b1e] rounded-xl p-2 border border-slate-800">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={currentRoute.elevationData}>
                    <defs>
                      <linearGradient id="elevGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.6}/>
                        <stop offset="95%" stopColor="#00e5ff" stopOpacity={0.0}/>
                      </linearGradient>
                      <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ff2a5f" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#ff2a5f" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="dist" stroke="#64748b" tick={{ fontSize: 10 }} unit=" km" />
                    <YAxis stroke="#64748b" tick={{ fontSize: 10 }} unit=" m" />
                    <Tooltip contentStyle={{ backgroundColor: '#0d1330', borderColor: '#1e295d', borderRadius: '8px', fontSize: '11px' }} />
                    <Area type="monotone" dataKey="elev" stroke="#00e5ff" fillOpacity={1} fill="url(#elevGrad)" name="Terrain Elevation (m MSL)" />
                    <Area type="monotone" dataKey="depth" stroke="#ff2a5f" fillOpacity={1} fill="url(#waterGrad)" name="Waterlogging Depth (m)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Turn-by-turn flood directions */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">Turn-by-Turn Safe Navigation:</div>
              <div className="space-y-1.5">
                {currentRoute.turns.map((step, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800 text-xs flex items-center space-x-2.5 text-slate-300">
                    <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setActiveTab('living-city')}
                className="flex-1 py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/30 transition-all"
              >
                <Navigation2 className="w-4 h-4" />
                <span>Render Evacuation Route on Live Map</span>
              </button>

              <button
                onClick={() => setActiveTab('citizen-mode')}
                className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-xs border border-cyan-500/30 flex items-center justify-center space-x-2 transition-all"
              >
                <span>Switch to Citizen Mobile Nav</span>
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
`;

fs.writeFileSync('src/pages/SafeRouteIntelligence.jsx', content, 'utf8');
console.log('src/pages/SafeRouteIntelligence.jsx generated');
