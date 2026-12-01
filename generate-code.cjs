const fs = require('fs');
const path = require('path');

// 1. src/index.css
const indexCss = `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    background-color: #050814;
    color: #e2e8f0;
    font-family: 'Inter', sans-serif;
    overflow-x: hidden;
  }
}

/* Custom Tactical Glassmorphism */
.glass-panel {
  background: rgba(11, 17, 44, 0.78);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(30, 41, 93, 0.8);
}

.glass-panel-glow {
  background: rgba(15, 23, 56, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(0, 229, 255, 0.35);
  box-shadow: 0 0 20px -5px rgba(0, 229, 255, 0.25);
}

.glass-panel-danger {
  background: rgba(35, 10, 25, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 42, 95, 0.4);
  box-shadow: 0 0 25px -5px rgba(255, 42, 95, 0.3);
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: #070b1c;
}
::-webkit-scrollbar-thumb {
  background: #1e295d;
  border-radius: 9999px;
}
::-webkit-scrollbar-thumb:hover {
  background: #00e5ff;
}

/* Radar Scan Line */
.radar-grid {
  background-image: 
    radial-gradient(circle at center, rgba(0, 229, 255, 0.15) 0%, transparent 70%),
    linear-gradient(rgba(0, 229, 255, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 229, 255, 0.1) 1px, transparent 1px);
  background-size: 100% 100%, 30px 30px, 30px 30px;
}

/* Leaflet Dark Custom Theme */
.leaflet-container {
  background: #070c20 !important;
  font-family: 'Inter', sans-serif !important;
}
.leaflet-popup-content-wrapper, .leaflet-popup-tip {
  background: #0b112c !important;
  color: #f1f5f9 !important;
  border: 1px solid #1e295d !important;
  border-radius: 12px !important;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.8) !important;
}
`;

fs.writeFileSync('src/index.css', indexCss, 'utf8');
console.log('src/index.css written');
