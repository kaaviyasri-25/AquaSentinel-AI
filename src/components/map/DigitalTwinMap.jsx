import React, { useEffect, useRef, useState } from 'react';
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
      polygon.bindTooltip(`
        <div style="font-family: 'Inter', sans-serif; padding: 4px;">
          <b style="color: #00e5ff;">${ward.name}</b><br/>
          <span style="font-size: 11px; color: #e2e8f0;">Flood Risk: <b>${ward.id === 'ward-12' ? nowcastMetrics.riskLevel : ward.baseRisk}</b></span><br/>
          <span style="font-size: 10px; color: #94a3b8;">Click to inspect hydraulic twin</span>
        </div>
      `, { sticky: true });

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

      polyline.bindTooltip(`
        <div style="padding: 4px;">
          <b style="color: #38bdf8;">${channel.name}</b><br/>
          <span style="font-size: 11px;">Load: <b>${channel.loadPct}%</b> | Cap: ${channel.capacityM3s} m³/s</span>
        </div>
      `);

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
      const iconHtml = `
        <div style="
          width: 28px; height: 28px; 
          border-radius: 50%; 
          background: ${isCritical ? 'rgba(255, 42, 95, 0.3)' : 'rgba(0, 229, 255, 0.3)'}; 
          border: 2px solid ${isCritical ? '#ff2a5f' : '#00e5ff'}; 
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 0 12px ${isCritical ? '#ff2a5f' : '#00e5ff'};
        ">
          <div style="width: 8px; height: 8px; border-radius: 50%; background: #ffffff;"></div>
        </div>
      `;

      const customIcon = L.divIcon({
        className: 'custom-sensor-icon',
        html: iconHtml,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      const marker = L.marker(sensor.coordinates, { icon: customIcon });
      marker.bindTooltip(`
        <div style="padding: 4px;">
          <b style="color: #00e5ff;">${sensor.name}</b><br/>
          <span style="font-size: 11px;">Depth: <b>${sensor.waterLevelM} m</b> (Threshold: ${sensor.thresholdM}m)</span><br/>
          <span style="font-size: 10px; color: ${isCritical ? '#ff2a5f' : '#00f59b'};">Telemetry: ${sensor.status}</span>
        </div>
      `);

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
          const iconHtml = `
            <div style="
              width: 24px; height: 24px; 
              background: #ff2a5f; 
              transform: rotate(45deg);
              display: flex; align-items: center; justify-content: center;
              box-shadow: 0 0 10px #ff2a5f;
            ">
              <span style="color: white; font-size: 11px; font-weight: 900; transform: rotate(-45deg);">!</span>
            </div>
          `;
          const icon = L.divIcon({
            className: 'blk-icon',
            html: iconHtml,
            iconSize: [24, 24],
            iconAnchor: [12, 12]
          });
          const marker = L.marker(blk.coordinates, { icon });
          marker.bindTooltip(`<b>${blk.name}</b><br/>${blk.category} (${blk.blockagePct}% Choked)`);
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
          const iconHtml = `
            <div style="
              width: 26px; height: 26px; 
              border-radius: 8px;
              background: #00f59b; 
              display: flex; align-items: center; justify-content: center;
              box-shadow: 0 0 12px rgba(0, 245, 155, 0.6);
            ">
              <span style="color: #050814; font-size: 13px; font-weight: bold;">⌂</span>
            </div>
          `;
          const icon = L.divIcon({
            className: 'shl-icon',
            html: iconHtml,
            iconSize: [26, 26],
            iconAnchor: [13, 13]
          });
          const marker = L.marker(shl.coordinates, { icon });
          marker.bindTooltip(`<b>${shl.name}</b><br/>Capacity: ${shl.currentOccupancy}/${shl.capacity} | Elev: ${shl.elevationM}m`);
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
