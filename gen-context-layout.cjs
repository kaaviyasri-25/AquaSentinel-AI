const fs = require('fs');

const contextCode = `import React, { createContext, useContext, useState, useEffect } from 'react';
import { WARDS_DATA, DRAINAGE_CHANNELS, IOT_SENSORS, BLOCKAGE_POINTS, SHELTERS } from '../data/mockCityData';
import { computeFloodNowcast } from '../utils/hydraulicEngine';

const FloodSimulationContext = createContext(null);

export function FloodSimulationProvider({ children }) {
  // Navigation active tab
  const [activeTab, setActiveTab] = useState('living-city');
  const [enteredCity, setEnteredCity] = useState(false);

  // User Role ('officer' | 'citizen')
  const [userRole, setUserRole] = useState('officer');

  // Simulation Sliders
  const [rainfallIntensity, setRainfallIntensity] = useState(72); // mm/hr
  const [rainfallDuration, setRainfallDuration] = useState(45); // mins
  const [blockageLevel, setBlockageLevel] = useState(48); // %
  const [drainageCapacity, setDrainageCapacity] = useState(100); // %
  const [tideLevel, setTideLevel] = useState(0.2); // m

  // Active Preset Scenario
  const [activePreset, setActivePreset] = useState('scenario-3');

  // Selected Ward for deep inspection
  const [selectedWard, setSelectedWard] = useState(WARDS_DATA[0]);

  // Map Layer Toggles
  const [layers, setLayers] = useState({
    rainfall: true,
    drainage: true,
    floodRisk: true,
    sensors: true,
    blockages: true,
    shelters: true,
    roadClosures: true,
    waterFlow: true
  });

  // Emergency Alert Modal
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const [emergencyAlertDismissed, setEmergencyAlertDismissed] = useState(false);

  // SIH Demo Walkthrough Tour
  const [isDemoTourActive, setIsDemoTourActive] = useState(false);
  const [demoTourStep, setDemoTourStep] = useState(0);

  // Municipal Response Tasks
  const [tasks, setTasks] = useState([
    {
      id: "TSK-1092",
      wardId: "ward-12",
      location: "Velachery 100ft Bypass Inflow Grate",
      issue: "High silt & plastic chokepoint (48% obstruction)",
      priority: "Critical",
      assignedTeam: "Drainage Wing Unit #4 (Super-Sucker)",
      status: "In Progress",
      etaMinutes: 18,
      createdAt: "12 mins ago"
    },
    {
      id: "TSK-1093",
      wardId: "ward-12",
      location: "Taramani Link Road Culvert",
      issue: "Hydraulic backwater overflow risk",
      priority: "High",
      assignedTeam: "Quick Response Pump Team Bravo",
      status: "Dispatched",
      etaMinutes: 25,
      createdAt: "8 mins ago"
    },
    {
      id: "TSK-1094",
      wardId: "ward-08",
      location: "G.N. Chetty Road Flyover Ingress",
      issue: "De-silting box culvert vent #4",
      priority: "Medium",
      assignedTeam: "Municipal De-silting Squad C",
      status: "Pending",
      etaMinutes: 40,
      createdAt: "22 mins ago"
    },
    {
      id: "TSK-1095",
      wardId: "ward-14",
      location: "Medavakkam Lake Outflow Gate",
      issue: "Surplus sluice valve clearance",
      priority: "High",
      assignedTeam: "Water Resources Department Sluice Crew",
      status: "In Progress",
      etaMinutes: 15,
      createdAt: "5 mins ago"
    }
  ]);

  // Dynamic Hydraulic Computed Metrics based on sliders
  const nowcastMetrics = computeFloodNowcast({
    rainfallIntensityMm: rainfallIntensity,
    durationMinutes: rainfallDuration,
    blockagePct: blockageLevel,
    drainageBaseCapacity: drainageCapacity,
    seaLevelTideOffsetM: tideLevel
  });

  // Sluice gates & pump state overrides
  const [pumpsActive, setPumpsActive] = useState({
    "pump-vlc": true,
    "pump-tng": true,
    "pump-ady": false,
    "pump-mrn": true
  });

  const togglePump = (pumpId) => {
    setPumpsActive(prev => ({
      ...prev,
      [pumpId]: !prev[pumpId]
    }));
  };

  // Add task from vision AI or citizen report
  const addMunicipalTask = (newTask) => {
    setTasks(prev => [
      {
        id: \`TSK-\${Math.floor(1000 + Math.random() * 9000)}\`,
        createdAt: "Just now",
        status: "Dispatched",
        ...newTask
      },
      ...prev
    ]);
  };

  const updateTaskStatus = (taskId, newStatus, assignedTeam) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return {
          ...t,
          status: newStatus,
          ...(assignedTeam ? { assignedTeam } : {})
        };
      }
      return t;
    }));
  };

  // Preset Scenario loader
  const applyPresetScenario = (scenarioKey) => {
    setActivePreset(scenarioKey);
    if (scenarioKey === 'scenario-1') {
      // Normal Rainfall
      setRainfallIntensity(20);
      setRainfallDuration(30);
      setBlockageLevel(15);
      setDrainageCapacity(100);
    } else if (scenarioKey === 'scenario-2') {
      // Heavy Rainfall
      setRainfallIntensity(70);
      setRainfallDuration(45);
      setBlockageLevel(25);
      setDrainageCapacity(90);
    } else if (scenarioKey === 'scenario-3') {
      // Heavy Rainfall + Blockage
      setRainfallIntensity(100);
      setRainfallDuration(60);
      setBlockageLevel(60);
      setDrainageCapacity(85);
    } else if (scenarioKey === 'scenario-4') {
      // Extreme Cloudburst / Cyclone Michaung Level
      setRainfallIntensity(140);
      setRainfallDuration(90);
      setBlockageLevel(75);
      setDrainageCapacity(70);
      setTideLevel(0.6);
    }
  };

  return (
    <FloodSimulationContext.Provider
      value={{
        activeTab,
        setActiveTab,
        enteredCity,
        setEnteredCity,
        userRole,
        setUserRole,
        rainfallIntensity,
        setRainfallIntensity,
        rainfallDuration,
        setRainfallDuration,
        blockageLevel,
        setBlockageLevel,
        drainageCapacity,
        setDrainageCapacity,
        tideLevel,
        setTideLevel,
        activePreset,
        applyPresetScenario,
        selectedWard,
        setSelectedWard,
        layers,
        setLayers,
        isEmergencyModalOpen,
        setIsEmergencyModalOpen,
        emergencyAlertDismissed,
        setEmergencyAlertDismissed,
        isDemoTourActive,
        setIsDemoTourActive,
        demoTourStep,
        setDemoTourStep,
        tasks,
        addMunicipalTask,
        updateTaskStatus,
        nowcastMetrics,
        pumpsActive,
        togglePump
      }}
    >
      {children}
    </FloodSimulationContext.Provider>
  );
}

export const useFloodSim = () => {
  const context = useContext(FloodSimulationContext);
  if (!context) throw new Error("useFloodSim must be used within FloodSimulationProvider");
  return context;
};
`;

fs.writeFileSync('src/context/FloodSimulationContext.jsx', contextCode, 'utf8');
console.log('src/context/FloodSimulationContext.jsx written');
`;

fs.writeFileSync('gen-context-layout.cjs', contextCode, 'utf8');
console.log('gen-context-layout script created');
