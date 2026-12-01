import fs from 'fs';

const mockCityData = `// Real-world modeled urban drainage testbed (Chennai Basin)
export const WARDS_DATA = [
  {
    id: "ward-12",
    name: "Ward 12 - Velachery West",
    zone: "South Zone",
    areaKm2: 4.8,
    population: 84500,
    elevationM: 3.2,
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

const aiModelPresets = `export const BLOCKAGE_DETECTION_SAMPLES = [
  {
    id: "SAMPLE-01",
    title: "Storm Drain Grate Clogging (Velachery 100ft)",
    category: "Garbage & Plastic Debris",
    image: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&w=800&q=80",
    confidence: 94.8,
    severity: "High",
    blockageRatio: 65,
    estimatedVolumeM3: 4.2,
    detectionBoxes: [
      { label: "Plastic Waste & Debris", x: 22, y: 35, w: 45, h: 38, conf: 96 },
      { label: "Water Flow Obstruction", x: 45, y: 60, w: 30, h: 25, conf: 92 }
    ],
    recommendedAction: "Dispatch high-velocity suction super-sucker unit immediately to prevent upstream backwater.",
    wardId: "ward-12",
    location: "100 Feet Bypass Road, Inflow Sump 4"
  },
  {
    id: "SAMPLE-02",
    title: "Culvert Silt Surcharge (T. Nagar Mambalam)",
    category: "Silt & Mud Sedimentation",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
    confidence: 91.2,
    severity: "High",
    blockageRatio: 52,
    estimatedVolumeM3: 7.8,
    detectionBoxes: [
      { label: "Compacted Sediment", x: 15, y: 40, w: 70, h: 42, conf: 93 },
      { label: "Reduced Vent Area", x: 30, y: 20, w: 40, h: 30, conf: 89 }
    ],
    recommendedAction: "Deploy mechanical mini-excavator to clear 50m culvert barrel within 4 hours.",
    wardId: "ward-08",
    location: "G.N. Chetty Road, Box Culvert Inlet"
  },
  {
    id: "SAMPLE-03",
    title: "Broken Manhole Cover & Overflow (Madipakkam)",
    category: "Structural Damage & Overflow",
    image: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=800&q=80",
    confidence: 97.4,
    severity: "Critical",
    blockageRatio: 80,
    estimatedVolumeM3: 3.1,
    detectionBoxes: [
      { label: "Shattered Cast Iron Grate", x: 35, y: 30, w: 35, h: 40, conf: 98 },
      { label: "Active Geysering Outflow", x: 25, y: 55, w: 50, h: 35, conf: 96 }
    ],
    recommendedAction: "Cordon off road, replace reinforced composite frame, engage portable submersible pump.",
    wardId: "ward-14",
    location: "Medavakkam Main Rd, Junction 3"
  }
];

export const TAMIL_ALERTS = {
  criticalWarning: "உங்கள் பகுதியில் அடுத்த 30 நிமிடங்களில் வெள்ள அபாயம் அதிகம். 3வது குறுக்கு தெருவைத் தவிர்த்து பாதுகாப்பான மாற்று வழியைப் பயன்படுத்தவும்.",
  advisory: "மழைப்பொழிவு அதிகரித்து வருவதால் வடிகால் நிரம்பும் சூழல் உள்ளது. தேவையின்றி தாழ்வான பகுதிகளுக்கு செல்வதை தவிர்க்கவும்.",
  shelterNotice: "அருகிலுள்ள வேளச்சேரி நிவாரண முகாம் திறக்கப்பட்டுள்ளது. உணவு, குடிநீர் மற்றும் அவசர மருத்துவ வசதிகள் தயார் நிலையில் உள்ளன.",
  emergencyHelpline: "மாநகராட்சி அவசர கட்டுப்பாட்டு அறை: 1913 | மாநில பேரிடர் மேலாண்மை: 1077"
};

export const AI_EXPLAINABILITY_FACTORS = [
  {
    name: "Rainfall vs Drainage Threshold",
    weight: 38,
    value: "72 mm/hr (Exceeds 45 mm/hr safe design capacity by +60%)",
    status: "Severe Risk",
    impactColor: "#ff2a5f"
  },
  {
    name: "Drainage Conduit Load",
    weight: 24,
    value: "Velachery Canal at 92% capacity (Downstream backwater observed)",
    status: "Critical Saturation",
    impactColor: "#ff2a5f"
  },
  {
    name: "Micro-Culvert Silt Blockage",
    weight: 18,
    value: "48% cross-sectional hydraulic obstruction reported via IoT Sensor #VLC-01",
    status: "High Chokepoint",
    impactColor: "#ffb703"
  },
  {
    name: "Terrain Elevation & Basin Depression",
    weight: 12,
    value: "Elevation: 3.2m MSL (Natural saucer-bowl topography draining 4 neighboring wards)",
    status: "Topographic Vulnerability",
    impactColor: "#ffb703"
  },
  {
    name: "Historical Inundation Recurrence",
    weight: 8,
    value: "84% recurrence probability under >50mm precipitation events (2015, 2021, 2023 data)",
    status: "Pattern Match Confirmed",
    impactColor: "#00e5ff"
  }
];
`;
fs.writeFileSync('src/data/aiModelPresets.js', aiModelPresets, 'utf8');

const hydraulicEngine = `export function computeFloodNowcast({
  rainfallIntensityMm = 72,
  durationMinutes = 45,
  blockagePct = 48,
  drainageBaseCapacity = 100,
  seaLevelTideOffsetM = 0.2
}) {
  const runoffCoeff = 0.88;
  const rawRunoffVolume = rainfallIntensityMm * runoffCoeff * (durationMinutes / 60);
  const effectiveCapacity = Math.max(10, drainageBaseCapacity * (1 - (blockagePct / 100) * 0.85) - (seaLevelTideOffsetM * 15));
  const hydraulicStressRatio = rawRunoffVolume / (effectiveCapacity * 0.45);
  const floodProbability = Math.min(99, Math.max(5, Math.round((hydraulicStressRatio / 1.8) * 100)));

  let predictedDepth = 0;
  if (hydraulicStressRatio > 0.8) {
    predictedDepth = parseFloat(((hydraulicStressRatio - 0.75) * 0.65).toFixed(2));
  }
  if (predictedDepth > 1.45) predictedDepth = 1.45;

  const drainageLoadPct = Math.min(100, Math.round(hydraulicStressRatio * 75));

  let riskLevel = "Low";
  let riskColor = "#00f59b";
  if (floodProbability >= 75) {
    riskLevel = "Critical";
    riskColor = "#ff2a5f";
  } else if (floodProbability >= 50) {
    riskLevel = "High";
    riskColor = "#ff7b00";
  } else if (floodProbability >= 25) {
    riskLevel = "Moderate";
    riskColor = "#ffb703";
  }

  const timeToPeakMinutes = Math.max(12, Math.round(45 - (rainfallIntensityMm * 0.3) - (blockagePct * 0.15)));

  return {
    rawRunoffVolume: parseFloat(rawRunoffVolume.toFixed(1)),
    effectiveCapacity: parseFloat(effectiveCapacity.toFixed(1)),
    drainageLoadPct,
    floodProbability,
    predictedDepth,
    riskLevel,
    riskColor,
    timeToPeakMinutes,
    affectedRoadCount: Math.min(12, Math.max(1, Math.round(hydraulicStressRatio * 4.2))),
    estimatedDisplacedPeople: Math.round(floodProbability * 140)
  };
}

export function generateNowcastHydrograph(currentRiskScore, rainfallMm) {
  return [
    { time: "T - 30m", rainfall: Math.max(10, rainfallMm - 30), drainLoad: 35, risk: 22, depth: 0.05 },
    { time: "T - 15m", rainfall: Math.max(20, rainfallMm - 15), drainLoad: 55, risk: 44, depth: 0.18 },
    { time: "Current (T0)", rainfall: rainfallMm, drainLoad: 92, risk: currentRiskScore, depth: 0.82 },
    { time: "T + 15m", rainfall: Math.min(140, rainfallMm + 10), drainLoad: 96, risk: Math.min(98, currentRiskScore + 6), depth: 0.95 },
    { time: "T + 30m", rainfall: Math.min(150, rainfallMm + 15), drainLoad: 99, risk: Math.min(99, currentRiskScore + 10), depth: 1.12 },
    { time: "T + 45m", rainfall: Math.max(40, rainfallMm - 10), drainLoad: 94, risk: Math.max(30, currentRiskScore + 4), depth: 1.05 },
    { time: "T + 60m", rainfall: Math.max(25, rainfallMm - 30), drainLoad: 80, risk: Math.max(20, currentRiskScore - 15), depth: 0.70 },
  ];
}
`;
fs.writeFileSync('src/utils/hydraulicEngine.js', hydraulicEngine, 'utf8');

console.log('src/data and src/utils written successfully');
