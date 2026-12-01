import fs from 'fs';

const content = `import React from 'react';
import GlassCard from '../components/common/GlassCard';
import { 
  BarChart3, TrendingUp, CheckCircle2, Clock, 
  ShieldCheck, AlertTriangle, ArrowUpRight, Activity 
} from 'lucide-react';
import { 
  ResponsiveContainer, LineChart, Line, BarChart, Bar, 
  XAxis, YAxis, Tooltip, CartesianGrid, Legend, PieChart, Pie, Cell 
} from 'recharts';

const ACCURACY_DATA = [
  { month: "Jan", accuracy: 91.2, leadTimeMins: 38 },
  { month: "Feb", accuracy: 92.5, leadTimeMins: 42 },
  { month: "Mar", accuracy: 93.1, leadTimeMins: 45 },
  { month: "Apr", accuracy: 94.4, leadTimeMins: 48 },
  { month: "May", accuracy: 95.2, leadTimeMins: 52 },
  { month: "Jun", accuracy: 96.8, leadTimeMins: 58 },
];

const WARD_VULNERABILITY = [
  { ward: "Ward 12 (Velachery)", riskScore: 86, floodEvents: 14, blockageRate: 48 },
  { ward: "Ward 08 (T. Nagar)", riskScore: 68, floodEvents: 9, blockageRate: 35 },
  { ward: "Ward 14 (Madipakkam)", riskScore: 74, floodEvents: 11, blockageRate: 42 },
  { ward: "Ward 04 (Adyar)", riskScore: 42, floodEvents: 4, blockageRate: 20 },
  { ward: "Ward 02 (Marina)", riskScore: 18, floodEvents: 1, blockageRate: 12 },
];

const RESOLUTION_PIE = [
  { name: "Silt De-silting Completed", value: 65, color: "#00f59b" },
  { name: "In Progress / Active", value: 25, color: "#ffb703" },
  { name: "Under Inspection", value: 10, color: "#ff2a5f" },
];

export default function AnalyticsPage() {
  return (
    <div className="p-4 space-y-6 max-w-[1920px] mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-3 border-b border-cyan-500/30">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
              MUNICIPAL RESILIENCE METRICS & KPI DASHBOARD
            </span>
            <span className="text-xs text-slate-400 font-mono">Real-time Telemetry Analytics</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Analytics, Insights & Prediction Performance
          </h1>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono">
          <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-cyan-400 font-bold">
            Average Nowcast Accuracy: 94.2%
          </span>
        </div>
      </div>

      {/* Top 4 KPI Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/80 border border-cyan-500/40 space-y-1">
          <div className="text-[10px] text-slate-400 uppercase font-semibold">Flood Prediction Accuracy</div>
          <div className="text-3xl font-black font-mono text-cyan-300">96.8%</div>
          <div className="text-[10px] text-emerald-400 flex items-center space-x-1">
            <TrendingUp className="w-3 h-3" />
            <span>+5.6% improvement with radar coupling</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-emerald-500/40 space-y-1">
          <div className="text-[10px] text-slate-400 uppercase font-semibold">Successful Early Warnings</div>
          <div className="text-3xl font-black font-mono text-emerald-400">1,248</div>
          <div className="text-[10px] text-slate-400">Delivered via Tamil SMS & App Push</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-purple-500/40 space-y-1">
          <div className="text-[10px] text-slate-400 uppercase font-semibold">Mean Lead Warning Time</div>
          <div className="text-3xl font-black font-mono text-purple-300">48 Mins</div>
          <div className="text-[10px] text-slate-400">Advance notice before street accumulation</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-amber-500/40 space-y-1">
          <div className="text-[10px] text-slate-400 uppercase font-semibold">Estimated Economic Loss Avoided</div>
          <div className="text-3xl font-black font-mono text-amber-300">₹370 Cr</div>
          <div className="text-[10px] text-slate-400">Across 2023-2026 Monsoon seasons</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart 1: Nowcast Accuracy & Lead Time Progression */}
        <div className="lg:col-span-8">
          <GlassCard glow className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  AI NOWCAST ACCURACY & LEAD WARNING TIME EVOLUTION
                </h3>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">Trained on 10-Yr Hydro Telemetry</span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={ACCURACY_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e295d" />
                  <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ backgroundColor: '#0d1330', borderColor: '#1e295d', borderRadius: '8px', fontSize: '11px' }} />
                  <Legend />
                  <Line type="monotone" dataKey="accuracy" stroke="#00e5ff" strokeWidth={3} name="Model Accuracy (%)" />
                  <Line type="monotone" dataKey="leadTimeMins" stroke="#9d4edd" strokeWidth={2.5} name="Lead Time (Minutes)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

        {/* Chart 2: Resolution Breakdown Pie */}
        <div className="lg:col-span-4">
          <GlassCard glow className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  WORK ORDER RESOLUTION STATUS
                </h3>
              </div>
            </div>

            <div className="h-48 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={RESOLUTION_PIE}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {RESOLUTION_PIE.map((entry, index) => (
                      <Cell key={\`cell-\${index}\`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0d1330', borderColor: '#1e295d', borderRadius: '8px', fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-1 text-xs">
              {RESOLUTION_PIE.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-[11px]">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-slate-300">{item.name}</span>
                  </div>
                  <span className="font-bold font-mono text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Chart 3: Ward Vulnerability Comparison */}
        <div className="lg:col-span-12">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <BarChart3 className="w-4 h-4 text-cyan-400" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  WARD-WISE FLOOD VULNERABILITY & DRAINAGE BLOCKAGE PROFILE
                </h3>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">Comparative Basin Matrix</span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WARD_VULNERABILITY}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e295d" />
                  <XAxis dataKey="ward" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ backgroundColor: '#0d1330', borderColor: '#1e295d', borderRadius: '8px', fontSize: '11px' }} />
                  <Legend />
                  <Bar dataKey="riskScore" fill="#ff2a5f" name="Vulnerability Score (0-100)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="blockageRate" fill="#ffb703" name="Silt Blockage %" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="floodEvents" fill="#00e5ff" name="Annual Waterlogging Events" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
`;

fs.writeFileSync('src/pages/AnalyticsPage.jsx', content, 'utf8');
console.log('src/pages/AnalyticsPage.jsx generated');
