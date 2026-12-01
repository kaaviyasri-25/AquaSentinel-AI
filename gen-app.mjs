import fs from 'fs';

const appCode = `import React from 'react';
import { FloodSimulationProvider, useFloodSim } from './context/FloodSimulationContext';
import Navbar from './components/layout/Navbar';
import TabNav from './components/layout/TabNav';
import EmergencyModal from './components/common/EmergencyModal';
import SihDemoTourModal from './components/common/SihDemoTourModal';

// Pages
import LivingCity from './pages/LivingCity';
import RiskRadar from './pages/RiskRadar';
import DrainageTwin from './pages/DrainageTwin';
import WhatIfSimulator from './pages/WhatIfSimulator';
import SafeRouteIntelligence from './pages/SafeRouteIntelligence';
import CitizenEmergencyMode from './pages/CitizenEmergencyMode';
import MunicipalCommandCenter from './pages/MunicipalCommandCenter';
import BlockageVisionAI from './pages/BlockageVisionAI';
import FloodReplay from './pages/FloodReplay';
import AnalyticsPage from './pages/AnalyticsPage';

function AppContent() {
  const { activeTab, enteredCity } = useFloodSim();

  const renderActivePage = () => {
    switch (activeTab) {
      case 'living-city':
        return <LivingCity />;
      case 'risk-radar':
        return <RiskRadar />;
      case 'drainage-twin':
        return <DrainageTwin />;
      case 'what-if':
        return <WhatIfSimulator />;
      case 'safe-route':
        return <SafeRouteIntelligence />;
      case 'citizen-mode':
        return <CitizenEmergencyMode />;
      case 'command-center':
        return <MunicipalCommandCenter />;
      case 'blockage-vision':
        return <BlockageVisionAI />;
      case 'flood-replay':
        return <FloodReplay />;
      case 'analytics':
        return <AnalyticsPage />;
      default:
        return <LivingCity />;
    }
  };

  return (
    <div className="min-h-screen bg-[#050814] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      {/* Top Tactical Command Bar */}
      <Navbar />

      {/* Navigation Tabs (visible once entered city or on any page) */}
      {enteredCity && <TabNav />}

      {/* Main Dynamic Viewport */}
      <main className="flex-1 w-full pb-12">
        {renderActivePage()}
      </main>

      {/* Global Emergency Modal */}
      <EmergencyModal />

      {/* SIH Hackathon Guided Tour Walkthrough Drawer */}
      <SihDemoTourModal />

      {/* Disaster Command Footer */}
      <footer className="w-full bg-[#040610] border-t border-[#161f48] py-4 px-6 text-center text-xs text-slate-500">
        <div className="max-w-[1920px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span className="text-slate-400 font-semibold">AquaSentinel AI</span>
            <span>— Smart India Hackathon Prototype • PS 26085 (Urban Flood Nowcasting System)</span>
          </div>
          <div className="font-mono text-[11px] text-slate-400">
            “See the flood before the city feels it.” | Chennai Urban Drainage Basin Digital Twin
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <FloodSimulationProvider>
      <AppContent />
    </FloodSimulationProvider>
  );
}
`;

fs.writeFileSync('src/App.jsx', appCode, 'utf8');
console.log('src/App.jsx written');

const mainCode = `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
`;

fs.writeFileSync('src/main.jsx', mainCode, 'utf8');
console.log('src/main.jsx written');
`;

fs.writeFileSync('gen-app.mjs', appCode, 'utf8');
console.log('gen-app.mjs generated');
