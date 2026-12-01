import fs from 'fs';

// 1. MapLayerControls.jsx
const layerControls = `import React from 'react';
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
              className={\`flex items-center space-x-1.5 px-2 py-1.5 rounded-lg text-xs font-medium transition-all text-left \${
                active 
                  ? 'bg-slate-800/90 text-white border border-cyan-500/40 shadow-sm' 
                  : 'bg-slate-900/40 text-slate-500 border border-slate-800 hover:text-slate-300'
              }\`}
            >
              <Icon className={\`w-3.5 h-3.5 \${active ? item.color : 'text-slate-600'}\`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
`;
fs.writeFileSync('src/components/map/MapLayerControls.jsx', layerControls, 'utf8');

// 2. WardDetailDrawer.jsx
const wardDrawer = `import React from 'react';
import { useFloodSim } from '../../context/FloodSimulationContext';
import { 
  X, AlertTriangle, Droplets, Activity, Gauge, 
  Navigation, BellRing, UserCheck, ShieldCheck, MapPin, Clock 
} from 'lucide-react';
import { computeFloodNowcast } from '../../utils/hydraulicEngine';

export default function WardDetailDrawer() {
  const { 
    selectedWard, setSelectedWard, 
    rainfallIntensity, rainfallDuration, blockageLevel,
    setActiveTab, setIsEmergencyModalOpen, addMunicipalTask 
  } = useFloodSim();

  if (!selectedWard) return null;

  // Compute dynamic ward metrics
  const wardNowcast = computeFloodNowcast({
    rainfallIntensityMm: selectedWard.id === 'ward-12' ? rainfallIntensity : Math.max(20, rainfallIntensity - 15),
    durationMinutes: rainfallDuration,
    blockagePct: selectedWard.id === 'ward-12' ? blockageLevel : Math.max(10, blockageLevel - 15),
    drainageBaseCapacity: 100
  });

  const handleIssueAlert = () => {
    setIsEmergencyModalOpen(true);
  };

  const handleAssignTeam = () => {
    addMunicipalTask({
      wardId: selectedWard.id,
      location: \`\${selectedWard.name} - Low Lying Chokepoint\`,
      issue: \`Priority De-silting & Flood Barrier Deployment (\${wardNowcast.riskLevel} Risk)\`,
      priority: wardNowcast.riskLevel === 'Critical' ? 'Critical' : 'High',
      assignedTeam: "Quick Response Pump Team Alpha",
      etaMinutes: 15
    });
    alert(\`Municipal Emergency Team assigned to \${selectedWard.name}! View task in Command Centre.\`);
  };

  return (
    <div className="absolute top-4 right-4 z-30 w-96 max-h-[92%] overflow-y-auto glass-panel-glow rounded-2xl p-5 border border-cyan-500/40 shadow-2xl backdrop-blur-xl animate-slide-left space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between pb-3 border-b border-cyan-500/30">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 uppercase">
              {selectedWard.zone}
            </span>
            <span className="text-xs text-slate-400 font-mono">ID: {selectedWard.id.toUpperCase()}</span>
          </div>
          <h3 className="text-lg font-black text-white mt-1">{selectedWard.name}</h3>
        </div>
        <button
          onClick={() => setSelectedWard(null)}
          className="p-1 rounded-lg bg-slate-900/60 hover:bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Risk Badge Bar */}
      <div className={\`p-3.5 rounded-xl border flex items-center justify-between \${
        wardNowcast.riskLevel === 'Critical' ? 'bg-rose-950/50 border-rose-500/60 text-rose-200' :
        wardNowcast.riskLevel === 'High' ? 'bg-amber-950/50 border-amber-500/60 text-amber-200' :
        'bg-emerald-950/50 border-emerald-500/60 text-emerald-200'
      }\`}>
        <div className="flex items-center space-x-2.5">
          <AlertTriangle className={\`w-6 h-6 \${wardNowcast.riskLevel === 'Critical' ? 'animate-bounce text-rose-400' : 'text-amber-400'}\`} />
          <div>
            <div className="text-xs font-bold uppercase tracking-wider">Current Flood Risk</div>
            <div className="text-xl font-black font-mono">{wardNowcast.riskLevel.toUpperCase()} ({wardNowcast.floodProbability}%)</div>
          </div>
        </div>
        <div className="text-right font-mono">
          <div className="text-[10px] text-slate-400 uppercase">Nowcast Depth</div>
          <div className="text-base font-bold text-cyan-300">{wardNowcast.predictedDepth} m</div>
        </div>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-2 gap-2.5 text-xs">
        <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800">
          <div className="text-slate-400 text-[10px] flex items-center space-x-1">
            <Droplets className="w-3 h-3 text-blue-400" />
            <span>Rainfall Intensity</span>
          </div>
          <div className="text-sm font-bold text-slate-200 font-mono mt-0.5">{rainfallIntensity} mm/hr</div>
        </div>

        <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800">
          <div className="text-slate-400 text-[10px] flex items-center space-x-1">
            <Gauge className="w-3 h-3 text-cyan-400" />
            <span>Drainage Load</span>
          </div>
          <div className="text-sm font-bold text-rose-400 font-mono mt-0.5">{wardNowcast.drainageLoadPct}% Saturation</div>
        </div>

        <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800">
          <div className="text-slate-400 text-[10px] flex items-center space-x-1">
            <Activity className="w-3 h-3 text-amber-400" />
            <span>Blockage Level</span>
          </div>
          <div className="text-sm font-bold text-amber-300 font-mono mt-0.5">{blockageLevel}% Choked</div>
        </div>

        <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800">
          <div className="text-slate-400 text-[10px] flex items-center space-x-1">
            <Clock className="w-3 h-3 text-purple-400" />
            <span>Prediction Horizon</span>
          </div>
          <div className="text-sm font-bold text-purple-300 font-mono mt-0.5">{wardNowcast.timeToPeakMinutes} mins to peak</div>
        </div>
      </div>

      {/* Hydraulic & Terrain Insights */}
      <div className="space-y-2 text-xs">
        <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1.5">
          <div className="font-semibold text-slate-300 flex items-center space-x-1.5">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>Topographic & Drainage Condition:</span>
          </div>
          <p className="text-slate-400 leading-relaxed text-[11px]">{selectedWard.statusNote}</p>
          <div className="text-[10px] text-cyan-400 font-mono pt-1">
            Elevation: {selectedWard.elevationM}m MSL | Pop: {selectedWard.population.toLocaleString()}
          </div>
        </div>

        {/* Affected Corridors */}
        <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1.5">
          <div className="font-semibold text-slate-300">Vulnerable Road Corridors:</div>
          <div className="flex flex-wrap gap-1">
            {selectedWard.affectedRoads.map((rd, i) => (
              <span key={i} className="px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/30 text-rose-300 text-[10px] font-mono">
                {rd}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons Matrix */}
      <div className="grid grid-cols-2 gap-2 pt-2">
        <button
          onClick={() => setActiveTab('risk-radar')}
          className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold border border-cyan-500/30 flex items-center justify-center space-x-1.5 transition-all"
        >
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          <span>View In Radar</span>
        </button>

        <button
          onClick={() => setActiveTab('safe-route')}
          className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 text-xs font-semibold border border-emerald-500/30 flex items-center justify-center space-x-1.5 transition-all"
        >
          <Navigation className="w-3.5 h-3.5 text-emerald-400" />
          <span>Find Safe Route</span>
        </button>

        <button
          onClick={handleIssueAlert}
          className="py-2.5 px-3 rounded-xl bg-rose-600/90 hover:bg-rose-500 text-white text-xs font-bold shadow-md shadow-rose-950/80 flex items-center justify-center space-x-1.5 transition-all"
        >
          <BellRing className="w-3.5 h-3.5" />
          <span>Issue Warning</span>
        </button>

        <button
          onClick={handleAssignTeam}
          className="py-2.5 px-3 rounded-xl bg-cyan-600/90 hover:bg-cyan-500 text-slate-950 text-xs font-bold shadow-md shadow-cyan-950/80 flex items-center justify-center space-x-1.5 transition-all"
        >
          <UserCheck className="w-3.5 h-3.5 text-slate-950" />
          <span>Assign Team</span>
        </button>
      </div>
    </div>
  );
}
`;
fs.writeFileSync('src/components/map/WardDetailDrawer.jsx', wardDrawer, 'utf8');

// 3. DigitalTwinMap.jsx (Leaflet + Interactive Canvas simulation)
const digitalTwinMap = `import React, { useEffect, useRef, useState } from 'react';
import { useFloodSim } from '../../context/FloodSimulationContext';
import { WARDS_DATA, DRAINAGE_CHANNELS, IOT_SENSORS, BLOCKAGE_POINTS, SHELTERS } from '../../data/mockCityData';
import MapLayerControls from './MapLayerControls';
import WardDetailDrawer from './WardDetailDrawer';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export default function DigitalTwinMap() {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const rainCanvasRef = useRef(null);
  const layersGroupRef = useRef({});

  const { 
    layers, selectedWard, setSelectedWard, 
    rainfallIntensity, blockageLevel, nowcastMetrics 
  } = useFloodSim();

  const [searchQuery, setSearchQuery] = useState('');

  // 1. Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [13.0100, 80.2350],
      zoom: 13,
      zoomControl: false,
      attributionControl: false
    });

    // Dark sleek tactical basemap tiles (CartoDB Dark Matter)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    mapInstanceRef.current = map;
    layersGroupRef.current = {
      wards: L.layerGroup().addTo(map),
      drainage: L.layerGroup().addTo(map),
      sensors: L.layerGroup().addTo(map),
      blockages: L.layerGroup().addTo(map),
      shelters: L.layerGroup().addTo(map),
    };

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // 2. Render Wards Layer
  useEffect(() => {
    if (!mapInstanceRef.current || !layersGroupRef.current.wards) return;
    const group = layersGroupRef.current.wards;
    group.clearLayers();

    if (!layers.floodRisk) return;

    WARDS_DATA.forEach(ward => {
      // Dynamic color calculation
      let fillColor = '#00f59b';
      let strokeColor = '#00f59b';
      let fillOpacity = 0.25;

      const isSelected = selectedWard?.id === ward.id;

      if (ward.id === 'ward-12') {
        fillColor = nowcastMetrics.riskLevel === 'Critical' ? '#ff2a5f' : '#ff7b00';
        strokeColor = fillColor;
        fillOpacity = 0.45;
      } else if (ward.baseRisk === 'High') {
        fillColor = '#ff7b00';
        strokeColor = '#ff7b00';
        fillOpacity = 0.35;
      } else if (ward.baseRisk === 'Moderate') {
        fillColor = '#ffb703';
        strokeColor = '#ffb703';
        fillOpacity = 0.30;
      }

      const polygon = L.polygon(ward.polygon, {
        color: strokeColor,
        weight: isSelected ? 3.5 : 2,
        fillColor: fillColor,
        fillOpacity: fillOpacity,
        dashArray: isSelected ? '6, 6' : null
      });

      // Tooltip & Click
      polygon.bindTooltip(\`
        <div style="font-family: 'Inter', sans-serif; padding: 4px;">
          <b style="color: #00e5ff;">\${ward.name}</b><br/>
          <span style="font-size: 11px; color: #e2e8f0;">Flood Risk: <b>\${ward.id === 'ward-12' ? nowcastMetrics.riskLevel : ward.baseRisk}</b></span><br/>
          <span style="font-size: 10px; color: #94a3b8;">Click to inspect hydraulic twin</span>
        </div>
      \`, { sticky: true });

      polygon.on('click', () => {
        setSelectedWard(ward);
      });

      group.addLayer(polygon);
    });
  }, [layers.floodRisk, selectedWard, nowcastMetrics]);

  // 3. Render Drainage Network Layer
  useEffect(() => {
    if (!mapInstanceRef.current || !layersGroupRef.current.drainage) return;
    const group = layersGroupRef.current.drainage;
    group.clearLayers();

    if (!layers.drainage) return;

    DRAINAGE_CHANNELS.forEach(channel => {
      let color = '#00e5ff';
      let weight = 4;
      let dashArray = '8, 6';

      if (channel.id === 'DRAIN-CH-02') {
        // Velachery Outlet
        color = nowcastMetrics.drainageLoadPct > 85 ? '#ff2a5f' : '#ffb703';
        weight = 5.5;
      } else if (channel.status === 'Overloaded') {
        color = '#ff7b00';
      }

      const polyline = L.polyline(channel.points, {
        color: color,
        weight: weight,
        opacity: 0.9,
        dashArray: layers.waterFlow ? dashArray : null,
      });

      polyline.bindTooltip(\`
        <div style="padding: 4px;">
          <b style="color: #38bdf8;">\${channel.name}</b><br/>
          <span style="font-size: 11px;">Load: <b>\${channel.loadPct}%</b> | Cap: \${channel.capacityM3s} m³/s</span>
        </div>
      \`);

      group.addLayer(polyline);
    });
  }, [layers.drainage, layers.waterFlow, nowcastMetrics]);

  // 4. Render IoT Sensors
  useEffect(() => {
    if (!mapInstanceRef.current || !layersGroupRef.current.sensors) return;
    const group = layersGroupRef.current.sensors;
    group.clearLayers();

    if (!layers.sensors) return;

    IOT_SENSORS.forEach(sensor => {
      const isCritical = sensor.status === 'ALERT';
      const iconHtml = \`
        <div style="
          width: 28px; height: 28px; 
          border-radius: 50%; 
          background: \${isCritical ? 'rgba(255, 42, 95, 0.3)' : 'rgba(0, 229, 255, 0.3)'}; 
          border: 2px solid \${isCritical ? '#ff2a5f' : '#00e5ff'}; 
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 0 12px \${isCritical ? '#ff2a5f' : '#00e5ff'};
        ">
          <div style="width: 8px; height: 8px; border-radius: 50%; background: #ffffff;"></div>
        </div>
      \`;

      const customIcon = L.divIcon({
        className: 'custom-sensor-icon',
        html: iconHtml,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      const marker = L.marker(sensor.coordinates, { icon: customIcon });
      marker.bindTooltip(\`
        <div style="padding: 4px;">
          <b style="color: #00e5ff;">\${sensor.name}</b><br/>
          <span style="font-size: 11px;">Depth: <b>\${sensor.waterLevelM} m</b> (Threshold: \${sensor.thresholdM}m)</span><br/>
          <span style="font-size: 10px; color: \${isCritical ? '#ff2a5f' : '#00f59b'};">Telemetry: \${sensor.status}</span>
        </div>
      \`);

      group.addLayer(marker);
    });
  }, [layers.sensors]);

  // 5. Render Blockage Points & Shelters
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Blockages
    if (layersGroupRef.current.blockages) {
      const bGroup = layersGroupRef.current.blockages;
      bGroup.clearLayers();
      if (layers.blockages) {
        BLOCKAGE_POINTS.forEach(blk => {
          const iconHtml = \`
            <div style="
              width: 24px; height: 24px; 
              background: #ff2a5f; 
              transform: rotate(45deg);
              display: flex; align-items: center; justify-content: center;
              box-shadow: 0 0 10px #ff2a5f;
            ">
              <span style="color: white; font-size: 11px; font-weight: 900; transform: rotate(-45deg);">!</span>
            </div>
          \`;
          const icon = L.divIcon({
            className: 'blk-icon',
            html: iconHtml,
            iconSize: [24, 24],
            iconAnchor: [12, 12]
          });
          const marker = L.marker(blk.coordinates, { icon });
          marker.bindTooltip(\`<b>\${blk.name}</b><br/>\${blk.category} (\${blk.blockagePct}% Choked)\`);
          bGroup.addLayer(marker);
        });
      }
    }

    // Shelters
    if (layersGroupRef.current.shelters) {
      const sGroup = layersGroupRef.current.shelters;
      sGroup.clearLayers();
      if (layers.shelters) {
        SHELTERS.forEach(shl => {
          const iconHtml = \`
            <div style="
              width: 26px; height: 26px; 
              border-radius: 8px;
              background: #00f59b; 
              display: flex; align-items: center; justify-content: center;
              box-shadow: 0 0 12px rgba(0, 245, 155, 0.6);
            ">
              <span style="color: #050814; font-size: 13px; font-weight: bold;">⌂</span>
            </div>
          \`;
          const icon = L.divIcon({
            className: 'shl-icon',
            html: iconHtml,
            iconSize: [26, 26],
            iconAnchor: [13, 13]
          });
          const marker = L.marker(shl.coordinates, { icon });
          marker.bindTooltip(\`<b>\${shl.name}</b><br/>Capacity: \${shl.currentOccupancy}/\${shl.capacity} | Elev: \${shl.elevationM}m\`);
          sGroup.addLayer(marker);
        });
      }
    }
  }, [layers.blockages, layers.shelters]);

  // 6. Rain Particle Canvas Simulation
  useEffect(() => {
    const canvas = rainCanvasRef.current;
    if (!canvas || !layers.rainfall) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const width = (canvas.width = canvas.offsetWidth);
    const height = (canvas.height = canvas.offsetHeight);

    const dropCount = Math.floor(rainfallIntensity * 2.2);
    const drops = [];

    for (let i = 0; i < dropCount; i++) {
      drops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        length: 8 + Math.random() * 12,
        speed: 8 + Math.random() * 8,
        opacity: 0.15 + Math.random() * 0.35
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = 'rgba(0, 229, 255, 0.4)';
      ctx.lineWidth = 1.2;

      drops.forEach(drop => {
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + 1.5, drop.y + drop.length);
        ctx.stroke();

        drop.y += drop.speed;
        drop.x += 0.5;

        if (drop.y > height) {
          drop.y = -15;
          drop.x = Math.random() * width;
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [layers.rainfall, rainfallIntensity]);

  // Search handler
  const handleSearch = (e) => {
    e.preventDefault();
    const match = WARDS_DATA.find(w => w.name.toLowerCase().includes(searchQuery.toLowerCase()));
    if (match && mapInstanceRef.current) {
      setSelectedWard(match);
      mapInstanceRef.current.flyTo(match.coordinates, 14, { duration: 1.5 });
    }
  };

  return (
    <div className="relative w-full h-full min-h-[550px] rounded-2xl overflow-hidden border border-[#1e295d] shadow-2xl bg-[#060a1e]">
      {/* Map Root */}
      <div ref={mapContainerRef} className="w-full h-full min-h-[550px]" />

      {/* Rain Particle Overlay */}
      {layers.rainfall && (
        <canvas
          ref={rainCanvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        />
      )}

      {/* Floating Layer Controls */}
      <MapLayerControls />

      {/* Search Bar on Map */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 w-80">
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            placeholder="Search ward or drainage point..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-900/90 border border-cyan-500/40 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 shadow-xl backdrop-blur-md"
          />
          <svg className="w-4 h-4 text-cyan-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </form>
      </div>

      {/* Map Watermark & Compass */}
      <div className="absolute bottom-4 left-4 z-20 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] text-slate-400 font-mono flex items-center space-x-2">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
        <span>LAT: 13.010° N | LON: 80.235° E | EPSG:4326</span>
      </div>

      {/* Ward Detail Side Panel */}
      <WardDetailDrawer />
    </div>
  );
}
`;
fs.writeFileSync('src/components/map/DigitalTwinMap.jsx', digitalTwinMap, 'utf8');

console.log('gen-map.mjs completed successfully');
