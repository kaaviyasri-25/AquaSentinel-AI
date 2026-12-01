const fs = require('fs');

const aiModelPresets = `
export const BLOCKAGE_DETECTION_SAMPLES = [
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
console.log('src/data/aiModelPresets.js written');

const hydraulicEngine = `
// Coupled Rainfall-Runoff and Drainage Network Simulation Model
export function computeFloodNowcast({
  rainfallIntensityMm = 72,
  durationMinutes = 45,
  blockagePct = 48,
  drainageBaseCapacity = 100, // %
  seaLevelTideOffsetM = 0.2 // tidal surcharge
}) {
  // Rational Method adapted: Q = C * I * A / 360
  // C (Runoff coefficient for dense urban asphalt) = 0.85
  const runoffCoeff = 0.88;
  const rawRunoffVolume = rainfallIntensityMm * runoffCoeff * (durationMinutes / 60);

  // Effective hydraulic capacity of drains taking blockage and tidal backwater into account
  const effectiveCapacity = Math.max(10, drainageBaseCapacity * (1 - (blockagePct / 100) * 0.85) - (seaLevelTideOffsetM * 15));

  // Hydrodynamic Stress Ratio
  const hydraulicStressRatio = rawRunoffVolume / (effectiveCapacity * 0.45);

  // Compute flood probability (0 - 100%)
  const floodProbability = Math.min(99, Math.max(5, Math.round((hydraulicStressRatio / 1.8) * 100)));

  // Predicted inundation depth (meters)
  let predictedDepth = 0;
  if (hydraulicStressRatio > 0.8) {
    predictedDepth = parseFloat(((hydraulicStressRatio - 0.75) * 0.65).toFixed(2));
  }
  if (predictedDepth > 1.45) predictedDepth = 1.45;

  // Drainage conduit saturation %
  const drainageLoadPct = Math.min(100, Math.round(hydraulicStressRatio * 75));

  // Risk Classification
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

  // Time to peak inundation (minutes)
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
  const steps = [
    { time: "T - 30m", rainfall: Math.max(10, rainfallMm - 30), drainLoad: 35, risk: 22, depth: 0.05 },
    { time: "T - 15m", rainfall: Math.max(20, rainfallMm - 15), drainLoad: 55, risk: 44, depth: 0.18 },
    { time: "Current (T0)", rainfall: rainfallMm, drainLoad: 92, risk: currentRiskScore, depth: 0.82 },
    { time: "T + 15m", rainfall: Math.min(140, rainfallMm + 10), drainLoad: 96, risk: Math.min(98, currentRiskScore + 6), depth: 0.95 },
    { time: "T + 30m", rainfall: Math.min(150, rainfallMm + 15), drainLoad: 99, risk: Math.min(99, currentRiskScore + 10), depth: 1.12 },
    { time: "T + 45m", rainfall: Math.max(40, rainfallMm - 10), drainLoad: 94, risk: Math.max(30, currentRiskScore + 4), depth: 1.05 },
    { time: "T + 60m", rainfall: Math.max(25, rainfallMm - 30), drainLoad: 80, risk: Math.max(20, currentRiskScore - 15), depth: 0.70 },
  ];
  return steps;
}
`;

fs.writeFileSync('src/utils/hydraulicEngine.js', hydraulicEngine, 'utf8');
console.log('src/utils/hydraulicEngine.js written');
