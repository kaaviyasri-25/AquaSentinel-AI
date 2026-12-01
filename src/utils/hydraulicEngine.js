export function computeFloodNowcast({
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
