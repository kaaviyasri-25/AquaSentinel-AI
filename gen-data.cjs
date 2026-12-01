const fs = require('fs');

const mockCityData = `
// Real-world modeled urban drainage testbed (Chennai Basin)
export const WARDS_DATA = [
  {
    id: "ward-12",
    name: "Ward 12 - Velachery West",
    zone: "South Zone",
    areaKm2: 4.8,
    population: 84500,
    elevationM: 3.2, // Low lying
    baseRisk: "Critical",
    currentRiskScore: 86,
    predictedWaterDepthM: 0.82,
    rainfallIntensityMm: 72,
    drainageLoadPct: 92,
    blockagePct: 48,
    soilSaturationPct: 88,
    criticalDrains: ["Velachery Main Channel", "Taramani Link Canal"],
    sensorIds: ["SENSOR-VLC-01", "SENSOR-VLC-02"],
    shelters: ["Velachery Community Hall", "Guru Nanak College Shelter"],
    affectedRoads: ["100 Feet Bypass Road", "Taramani Link Road", "Vijayanagar Junction"],
    coordinates: [12.9815, 80.2180],
    polygon: [
      [12.9900, 80.2080],
      [12.9920, 80.2280],
      [12.9730, 80.2310],
      [12.9690, 80.2110]
    ],
    lastMaintenance: "2026-08-28",
    pumpingStation: "Velachery Sluice Pump #4 (Active)",
    statusNote: "Severe hydraulic backwater from Pallikaranai marshland connection."
  },
  {
    id: "ward-08",
    name: "Ward 08 - T. Nagar Central",
    zone: "Central Zone",
    areaKm2: 3.5,
    population: 112000,
    elevationM: 5.4,
    baseRisk: "High",
    currentRiskScore: 68,
    predictedWaterDepthM: 0.45,
    rainfallIntensityMm: 65,
    drainageLoadPct: 78,
    blockagePct: 35,
    soilSaturationPct: 74,
    criticalDrains: ["Mambalam Canal Sector 2"],
    sensorIds: ["SENSOR-TNG-01"],
    shelters: ["T. Nagar Corporation School"],
    affectedRoads: ["G.N. Chetty Road", "Usman Road Flyover Base"],
    coordinates: [13.0418, 80.2341],
    polygon: [
      [13.0500, 80.2250],
      [13.0510, 80.2450],
      [13.0330, 80.2460],
      [13.0310, 80.2240]
    ],
    lastMaintenance: "2026-09-01",
    pumpingStation: "Mambalam Macro Sump #1",
    statusNote: "High commercial runoff volume straining micro-culverts."
  },
  {
    id: "ward-14",
    name: "Ward 14 - Madipakkam Lake Basin",
    zone: "South Zone",
    areaKm2: 5.2,
    population: 68000,
    elevationM: 2.8,
    baseRisk: "High",
    currentRiskScore: 74,
    predictedWaterDepthM: 0.58,
    rainfallIntensityMm: 68,
    drainageLoadPct: 84,
    blockagePct: 42,
    soilSaturationPct: 91,
    criticalDrains: ["Kilkattalai Surplus Channel"],
    sensorIds: ["SENSOR-MDP-01"],
    shelters: ["Madipakkam Govt Higher Secondary School"],
    affectedRoads: ["Medavakkam Main Road", "Balaiah Nagar 3rd Cross"],
    coordinates: [12.9647, 80.1961],
    polygon: [
      [12.9720, 80.1860],
      [12.9750, 80.2060],
      [12.9550, 80.2080],
      [12.9520, 80.1850]
    ],
    lastMaintenance: "2026-08-20",
    pumpingStation: "Lake Surplus Gate A",
    statusNote: "Lake surplus outflow exceeding inlet storm sewer capacity."
  },
  {
    id: "ward-04",
    name: "Ward 04 - Adyar Riverfront",
    zone: "South-Central Zone",
    areaKm2: 6.1,
    population: 95000,
    elevationM: 6.8,
    baseRisk: "Moderate",
    currentRiskScore: 42,
    predictedWaterDepthM: 0.20,
    rainfallIntensityMm: 55,
    drainageLoadPct: 62,
    blockagePct: 20,
    soilSaturationPct: 60,
    criticalDrains: ["Adyar Estuary Main Outfall"],
    sensorIds: ["SENSOR-ADY-01", "SENSOR-ADY-02"],
    shelters: ["Adyar Youth Center"],
    affectedRoads: ["Gandhi Mandapam Road", "Sardar Patel Road"],
    coordinates: [13.0067, 80.2570],
    polygon: [
      [13.0180, 80.2450],
      [13.0200, 80.2700],
      [12.9950, 80.2720],
      [12.9930, 80.2440]
    ],
    lastMaintenance: "2026-09-02",
    pumpingStation: "Adyar Tidal Regulating Weir",
    statusNote: "Flow steady; high tide window expected at 18:30 hrs."
  },
  {
    id: "ward-02",
    name: "Ward 02 - Marina Coastal Belt",
    zone: "East Coastal Zone",
    areaKm2: 4.2,
    population: 52000,
    elevationM: 8.5,
    baseRisk: "Low",
    currentRiskScore: 18,
    predictedWaterDepthM: 0.05,
    rainfallIntensityMm: 45,
    drainageLoadPct: 35,
    blockagePct: 12,
    soilSaturationPct: 45,
    criticalDrains: ["Cooum River Mouth", "Triplicane Outfall"],
    sensorIds: ["SENSOR-MRN-01"],
    shelters: ["Marina Beach High School"],
    affectedRoads: ["Kamarajar Salai"],
    coordinates: [13.0500, 80.2824],
    polygon: [
      [13.0650, 80.2720],
      [13.0670, 80.2920],
      [13.0350, 80.2940],
      [13.0330, 80.2710]
    ],
    lastMaintenance: "2026-09-04",
    pumpingStation: "Marina Seawall Discharge Pump",
    statusNote: "Direct sea discharge operating with high gradient."
  }
];

export const DRAINAGE_CHANNELS = [
  {
    id: "DRAIN-CH-01",
    name: "Buckingham Canal - South Sector",
    type: "Major Arterial Canal",
    capacityM3s: 180,
    currentFlowM3s: 158,
    loadPct: 88,
    blockagePct: 42,
    status: "Overloaded",
    points: [
      [13.0450, 80.2600],
      [13.0150, 80.2520],
      [12.9850, 80.2410],
      [12.9550, 80.2320]
    ]
  },
  {
    id: "DRAIN-CH-02",
    name: "Velachery - Pallikaranai Outlet Canal",
    type: "Primary Storm Conduit",
    capacityM3s: 85,
    currentFlowM3s: 81,
    loadPct: 95,
    blockagePct: 56,
    status: "Critical",
    points: [
      [12.9900, 80.2150],
      [12.9810, 80.2220],
      [12.9690, 80.2190],
      [12.9580, 80.2110]
    ]
  },
  {
    id: "DRAIN-CH-03",
    name: "Mambalam Canal Sub-artery",
    type: "Secondary Box Culvert",
    capacityM3s: 60,
    currentFlowM3s: 48,
    loadPct: 80,
    blockagePct: 35,
    status: "Warning",
    points: [
      [13.0480, 80.2280],
      [13.0380, 80.2370],
      [13.0250, 80.2480]
    ]
  },
  {
    id: "DRAIN-CH-04",
    name: "Adyar Estuary Discharge Arm",
    type: "River Outfall Channel",
    capacityM3s: 240,
    currentFlowM3s: 130,
    loadPct: 54,
    blockagePct: 15,
    status: "Normal",
    points: [
      [13.0150, 80.2420],
      [13.0100, 80.2580],
      [13.0070, 80.2750]
    ]
  }
];

export const IOT_SENSORS = [
  {
    id: "SENSOR-VLC-01",
    name: "Velachery 100ft Junction Ultrasonic Depth Node",
    wardId: "ward-12",
    type: "Ultrasonic Water Level + Doppler Velocity",
    coordinates: [12.9810, 80.2185],
    waterLevelM: 0.84,
    thresholdM: 0.50,
    flowRateM3s: 4.8,
    batteryPct: 94,
    status: "ALERT",
    history: [0.15, 0.22, 0.35, 0.52, 0.71, 0.84]
  },
  {
    id: "SENSOR-VLC-02",
    name: "Taramani Link Culvert Radar Sensor",
    wardId: "ward-12",
    type: "Radar Surcharge Sensor",
    coordinates: [12.9760, 80.2260],
    waterLevelM: 0.78,
    thresholdM: 0.45,
    flowRateM3s: 3.2,
    batteryPct: 89,
    status: "ALERT",
    history: [0.10, 0.18, 0.29, 0.48, 0.65, 0.78]
  },
  {
    id: "SENSOR-TNG-01",
    name: "Mambalam Canal Inlet Acoustic Sensor",
    wardId: "ward-08",
    type: "Acoustic Flow Profiler",
    coordinates: [13.0410, 80.2350],
    waterLevelM: 0.46,
    thresholdM: 0.40,
    flowRateM3s: 5.6,
    batteryPct: 98,
    status: "WARNING",
    history: [0.12, 0.18, 0.25, 0.34, 0.41, 0.46]
  },
  {
    id: "SENSOR-ADY-01",
    name: "Adyar Bridge Hydro-Telemetry Post",
    wardId: "ward-04",
    type: "Hydrostatic Pressure Probe",
    coordinates: [13.0080, 80.2560],
    waterLevelM: 0.24,
    thresholdM: 0.60,
    flowRateM3s: 18.2,
    batteryPct: 92,
    status: "NORMAL",
    history: [0.14, 0.16, 0.19, 0.21, 0.22, 0.24]
  }
];

export const BLOCKAGE_POINTS = [
  {
    id: "BLK-VLC-01",
    wardId: "ward-12",
    name: "Vijayanagar Storm Sump Inflow Grate",
    coordinates: [12.9830, 80.2170],
    severity: "CRITICAL",
    category: "Solid Waste & Plastic Debris",
    blockagePct: 65,
    detectedAt: "10 mins ago via AI Cam #14",
    actionRequired: "Urgent mechanized de-silting suction truck dispatch"
  },
  {
    id: "BLK-TNG-02",
    wardId: "ward-08",
    name: "G.N. Chetty Culvert Vent 4",
    coordinates: [13.0435, 80.2320],
    severity: "HIGH",
    category: "Heavy Silt Accumulation",
    blockagePct: 45,
    detectedAt: "35 mins ago via citizen report #902",
    actionRequired: "Manual rodder team clearance"
  }
];

export const SHELTERS = [
  {
    id: "SHL-01",
    name: "Velachery Community Relief Center",
    wardId: "ward-12",
    coordinates: [12.9860, 80.2120],
    capacity: 650,
    currentOccupancy: 180,
    elevationM: 7.2,
    facilities: ["Food & Clean Water", "Medical Station", "Power Backup", "Baby Care"],
    contact: "+91 44 2244 5501",
    status: "Open & Safe"
  },
  {
    id: "SHL-02",
    name: "Guru Nanak College Indoor Stadium Shelter",
    wardId: "ward-12",
    coordinates: [12.9910, 80.2210],
    capacity: 1200,
    currentOccupancy: 320,
    elevationM: 8.5,
    facilities: ["High-Capacity Shelter", "24/7 Ambulance", "Helipad Access", "Community Kitchen"],
    contact: "+91 44 2244 8899",
    status: "Open & Safe"
  },
  {
    id: "SHL-03",
    name: "T. Nagar Corporation School Relief Wing",
    wardId: "ward-08",
    coordinates: [13.0370, 80.2390],
    capacity: 450,
    currentOccupancy: 95,
    elevationM: 7.8,
    facilities: ["Emergency Dorms", "First Aid", "Drinking Water Supply"],
    contact: "+91 44 2814 3320",
    status: "Open & Safe"
  }
];

export const HISTORICAL_EVENTS = [
  {
    id: "EVT-2023",
    name: "December 2023 Coastal Deluge (Michaung)",
    rainfallPeakMm: 125,
    durationHrs: 36,
    impactedWards: 14,
    responseDelayHoursWithoutAI: 4.5,
    responseDelayHoursWithAI: 0.6,
    economicLossCrores: 480,
    avoidableExposurePct: 78
  },
  {
    id: "EVT-2021",
    name: "November 2021 Urban Flash Inundation",
    rainfallPeakMm: 95,
    durationHrs: 18,
    impactedWards: 9,
    responseDelayHoursWithoutAI: 3.2,
    responseDelayHoursWithAI: 0.4,
    economicLossCrores: 210,
    avoidableExposurePct: 82
  }
];
`;

fs.writeFileSync('src/data/mockCityData.js', mockCityData, 'utf8');
console.log('src/data/mockCityData.js written');
