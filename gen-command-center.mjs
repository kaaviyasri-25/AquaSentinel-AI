import fs from 'fs';

const content = `import React, { useState } from 'react';
import { useFloodSim } from '../context/FloodSimulationContext';
import GlassCard from '../components/common/GlassCard';
import { 
  Shield, AlertTriangle, Users, Truck, Home, 
  Clock, CheckCircle2, RefreshCw, Send, Plus, ArrowUpRight 
} from 'lucide-react';
import { WARDS_DATA, SHELTERS } from '../data/mockCityData';

export default function MunicipalCommandCenter() {
  const { 
    tasks, updateTaskStatus, addMunicipalTask, 
    nowcastMetrics, setActiveTab, setIsEmergencyModalOpen 
  } = useFloodSim();

  const [filterPriority, setFilterPriority] = useState('All');
  const [showNewTaskModal, setShowNewTaskModal] = useState(false);
  const [newTaskWard, setNewTaskWard] = useState('ward-12');
  const [newTaskLocation, setNewTaskLocation] = useState('Velachery Main Canal Outfall');
  const [newTaskIssue, setNewTaskIssue] = useState('High-Capacity Super-Sucker Deployment');
  const [newTaskPriority, setNewTaskPriority] = useState('Critical');
  const [newTaskTeam, setNewTaskTeam] = useState('NDRF Unit 4');

  const filteredTasks = filterPriority === 'All' 
    ? tasks 
    : tasks.filter(t => t.priority === filterPriority);

  const handleCreateTask = (e) => {
    e.preventDefault();
    addMunicipalTask({
      wardId: newTaskWard,
      location: newTaskLocation,
      issue: newTaskIssue,
      priority: newTaskPriority,
      assignedTeam: newTaskTeam,
      etaMinutes: 15
    });
    setShowNewTaskModal(false);
  };

  return (
    <div className="p-4 space-y-6 max-w-[1920px] mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-3 border-b border-cyan-500/30">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
              DISASTER MANAGEMENT AUTHORITY • OFFICER PORTAL
            </span>
            <span className="text-xs text-slate-400 font-mono">Incident Dispatch Grid</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Municipal Command Centre
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowNewTaskModal(true)}
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center space-x-1.5 shadow-lg shadow-cyan-500/30 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Create Emergency Work Order</span>
          </button>

          <button
            onClick={() => setIsEmergencyModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center space-x-1.5 shadow-lg shadow-rose-950 transition-all"
          >
            <AlertTriangle className="w-4 h-4" />
            <span>Broadcast Red Alert</span>
          </button>
        </div>
      </div>

      {/* KPI Telemetry Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 rounded-xl bg-slate-900/80 border border-rose-500/40 space-y-1">
          <div className="text-[10px] text-slate-400 uppercase font-semibold">High-Risk Wards</div>
          <div className="text-2xl font-black font-mono text-rose-400">3 Wards</div>
          <div className="text-[10px] text-rose-300/70">Velachery, T.Nagar, Madipakkam</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-amber-500/40 space-y-1">
          <div className="text-[10px] text-slate-400 uppercase font-semibold">Critical Drains</div>
          <div className="text-2xl font-black font-mono text-amber-300">4 Canals</div>
          <div className="text-[10px] text-amber-300/70">Buckingham & Velachery Link</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <div className="text-[10px] text-slate-400 uppercase font-semibold">Pending Reports</div>
          <div className="text-2xl font-black font-mono text-cyan-300">14 Verified</div>
          <div className="text-[10px] text-slate-400">Via Vision AI & Citizen App</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <div className="text-[10px] text-slate-400 uppercase font-semibold">Road Closures</div>
          <div className="text-2xl font-black font-mono text-rose-400">2 Corridors</div>
          <div className="text-[10px] text-slate-400">100ft Bypass & Vijayanagar</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <div className="text-[10px] text-slate-400 uppercase font-semibold">Available Teams</div>
          <div className="text-2xl font-black font-mono text-emerald-400">8 Units</div>
          <div className="text-[10px] text-emerald-300/70">NDRF + QRT + Suction Wings</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <div className="text-[10px] text-slate-400 uppercase font-semibold">Avg. Response Time</div>
          <div className="text-2xl font-black font-mono text-cyan-400">14 Mins</div>
          <div className="text-[10px] text-cyan-300/70">65% faster with AI Nowcast</div>
        </div>
      </div>

      {/* Task Management & Field Dispatch Kanban */}
      <GlassCard glow className="space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-black text-white uppercase tracking-wider">
              ACTIVE INCIDENT DISPATCH & WORK ORDERS ({tasks.length})
            </h3>
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <span className="text-slate-400">Filter Priority:</span>
            {['All', 'Critical', 'High', 'Medium'].map(p => (
              <button
                key={p}
                onClick={() => setFilterPriority(p)}
                className={\`px-2.5 py-1 rounded-lg font-semibold transition-all \${
                  filterPriority === p ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
                }\`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Task Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTasks.map(task => (
            <div 
              key={task.id} 
              className={\`p-4 rounded-xl border space-y-3 transition-all \${
                task.status === 'Resolved' ? 'bg-slate-950/40 border-slate-800 opacity-60' :
                task.priority === 'Critical' ? 'bg-rose-950/20 border-rose-500/40 shadow-lg' :
                'bg-slate-900/70 border-slate-800'
              }\`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono font-bold text-xs text-cyan-400">{task.id}</span>
                    <span className={\`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase \${
                      task.priority === 'Critical' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' :
                      task.priority === 'High' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' :
                      'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    }\`}>
                      {task.priority} Priority
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white mt-1">{task.location}</h4>
                </div>

                <span className={\`px-2.5 py-1 rounded-full text-xs font-mono font-bold \${
                  task.status === 'Resolved' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' :
                  task.status === 'In Progress' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40 animate-pulse' :
                  'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                }\`}>
                  {task.status}
                </span>
              </div>

              <div className="text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                {task.issue}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-1 font-mono">
                <div className="flex items-center space-x-1.5 text-cyan-300">
                  <Truck className="w-3.5 h-3.5" />
                  <span className="truncate max-w-[180px]">{task.assignedTeam}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-purple-400" />
                  <span>ETA: {task.etaMinutes} mins</span>
                </div>
              </div>

              {/* Action Buttons for Task */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800/80">
                <button
                  onClick={() => updateTaskStatus(task.id, 'In Progress', 'Quick Response Unit 1')}
                  className="py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold"
                >
                  In Progress
                </button>
                <button
                  onClick={() => updateTaskStatus(task.id, 'In Progress', 'NDRF Heavy Rescue Wing')}
                  className="py-1.5 px-2 rounded-lg bg-amber-900/40 hover:bg-amber-800/50 text-amber-300 text-xs font-semibold"
                >
                  Escalate
                </button>
                <button
                  onClick={() => updateTaskStatus(task.id, 'Resolved')}
                  className="py-1.5 px-2 rounded-lg bg-emerald-900/40 hover:bg-emerald-800/50 text-emerald-300 text-xs font-bold"
                >
                  Mark Resolved
                </button>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Shelters Telemetry */}
      <GlassCard className="space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <Home className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              SHELTER CAPACITIES & LIVE OCCUPANCY
            </span>
          </div>
          <span className="text-xs font-mono text-emerald-400 font-semibold">All Facilities Stocked (Food/Water/Medical)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {SHELTERS.map(shl => (
            <div key={shl.id} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex justify-between items-start">
                <div className="font-bold text-xs text-white">{shl.name}</div>
                <span className="text-xs font-mono text-emerald-400">{shl.elevationM}m MSL</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-cyan-400" 
                  style={{ width: \`\${(shl.currentOccupancy / shl.capacity) * 100}%\` }} 
                />
              </div>
              <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                <span>Occupancy: {shl.currentOccupancy} / {shl.capacity}</span>
                <span>{Math.round((shl.currentOccupancy / shl.capacity) * 100)}% Full</span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* New Work Order Modal */}
      {showNewTaskModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-[#0d1435] border border-cyan-500/40 rounded-2xl p-5 space-y-4 shadow-2xl">
            <h3 className="text-sm font-bold text-white uppercase pb-2 border-b border-slate-800">
              Create Disaster Management Work Order
            </h3>

            <form onSubmit={handleCreateTask} className="space-y-3 text-xs">
              <div>
                <label className="text-[10px] text-slate-400 uppercase font-semibold">Location / Chokepoint</label>
                <input
                  type="text"
                  value={newTaskLocation}
                  onChange={(e) => setNewTaskLocation(e.target.value)}
                  className="w-full mt-1 p-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-400 uppercase font-semibold">Issue Description</label>
                <input
                  type="text"
                  value={newTaskIssue}
                  onChange={(e) => setNewTaskIssue(e.target.value)}
                  className="w-full mt-1 p-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-semibold">Priority</label>
                  <select
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value)}
                    className="w-full mt-1 p-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                  >
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-semibold">Assign Team</label>
                  <select
                    value={newTaskTeam}
                    onChange={(e) => setNewTaskTeam(e.target.value)}
                    className="w-full mt-1 p-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                  >
                    <option value="NDRF Unit 4">NDRF Unit 4</option>
                    <option value="Quick Response Team Bravo">Quick Response Team Bravo</option>
                    <option value="Drainage De-Silting Squad C">Drainage De-Silting Squad C</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowNewTaskModal(false)}
                  className="flex-1 py-2 bg-slate-800 text-slate-300 font-semibold rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-cyan-500 text-slate-950 font-bold rounded-lg"
                >
                  Dispatch Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
`;

fs.writeFileSync('src/pages/MunicipalCommandCenter.jsx', content, 'utf8');
console.log('src/pages/MunicipalCommandCenter.jsx generated');
