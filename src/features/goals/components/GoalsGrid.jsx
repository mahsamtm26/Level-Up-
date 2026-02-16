import React, { useState } from 'react';
import useGoalStore from '../../../store/useGoalStore';
import { Trash2, Edit3, Target, ChevronRight, AlertCircle, Pin, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AddGoalModal from '../components/AddGoalModal'; 

export default function GoalsGrid() {
  const [isModalOpen, setIsModalOpen] = useState(false); //state to control the visibility of the Add/Edit Goal modal
  const [selectedGoal, setSelectedGoal] = useState(null); //state to hold the goal being edited (null when creating a new goal)
  const navigate = useNavigate();
  // Accessing goals and related functions from the global store
  const { goals, kpis, deleteGoal, updateProgress, togglePinGoal } = useGoalStore();


  // Function to handle the edit button click, which sets the selected goal and opens the modal in edit mode
  const handleEdit = (goal, e) => {
    e.stopPropagation();
    setSelectedGoal(goal);
    setIsModalOpen(true);
  };

  // Helper function to determine the CSS classes for the status badge based on the goal's status
  const getStatusColor = (status) => {
    switch (status) {
      case 'On Track': return 'text-brand-accent bg-brand-accent/10';
      case 'At Risk': return 'text-orange-500 bg-orange-500/10';
      default: return 'text-slate-400 bg-slate-400/10';
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {goals.map((goal) => {
          // Find the linked KPI for this goal, if it exists, to display its current value and target in the goal card
          const linkedKpi = kpis.find(k => k.id === goal.linkedKpiId);

          return (
            <div 
              key={goal.id} 
              onClick={() => navigate(`/goal/${goal.id}`)}
              className="cursor-pointer bg-brand-card border border-brand-border p-6 rounded-3xl group relative overflow-hidden transition-all hover:border-brand-primary/30"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="space-y-1">
                  <div className={`text-[10px] font-bold px-2 py-0.5 rounded-full inline-block uppercase tracking-wider ${getStatusColor(goal.status)}`}>
                    {goal.status}
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-brand-primary transition-colors">
                    {goal.title}
                  </h3>
                </div>

                
                <div className="flex gap-1">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePinGoal(goal.id);
                    }}
                    className={`p-2 rounded-xl transition-all duration-300 ${
                      goal.pinned 
                      ? 'bg-brand-primary/20 text-brand-primary' 
                      : 'text-slate-500 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <Pin size={16} fill={goal.pinned ? "currentColor" : "none"} className={goal.pinned ? "rotate-45" : ""} />
                  </button>
                  
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <button 
                      onClick={(e) => handleEdit(goal, e)}
                      className="p-2 hover:bg-slate-800 rounded-xl text-slate-500 hover:text-blue-400 transition-colors"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        if(confirm("Are you sure?")) deleteGoal(goal.id);
                      }}
                      className="p-2 hover:bg-red-500/10 rounded-xl text-slate-500 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {linkedKpi && (
                <div className="mb-4 p-3 bg-slate-900/50 border border-brand-border rounded-2xl flex justify-between items-center animate-in fade-in zoom-in duration-500">
                  <div className="flex items-center gap-2 text-brand-primary">
                    <Activity size={14} />
                    <span className="text-[10px] font-black uppercase tracking-tighter">Live Metric: {linkedKpi.name}</span>
                  </div>
                  <div className="font-mono text-xs font-bold text-white">
                    {linkedKpi.current} <span className="text-slate-600">/</span> {linkedKpi.target} 
                    <span className="ml-1 text-[10px] text-slate-500">{linkedKpi.unit}</span>
                  </div>
                </div>
              )}

              {/*  Progress */}
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div className="flex items-center gap-2 text-slate-500 text-xs">
                    <Target size={14} className="text-brand-primary" />
                    <span>{linkedKpi ? "KPI Progress" : "Task Completion"}</span>
                  </div>
                  <span className="text-2xl font-black text-white font-mono">
                    {goal.progress}<span className="text-brand-primary text-sm">%</span>
                  </span>
                </div>

                <div className="relative w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className={`absolute top-0 left-0 h-full bg-gradient-to-r from-brand-primary to-blue-400 transition-all duration-1000 ${linkedKpi ? 'shadow-[0_0_8px_rgba(59,130,246,0.4)]' : ''}`}
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>

                {!linkedKpi && (
                  <input 
                    type="range"
                    min="0"
                    max="100"
                    value={goal.progress}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => updateProgress(goal.id, parseInt(e.target.value))}
                    className="w-full h-1 opacity-0 group-hover:opacity-100 cursor-pointer accent-brand-primary transition-opacity"
                  />
                )}
              </div>

              {/* Footer */}
              <div className="mt-6 pt-6 border-t border-brand-border flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full border-2 border-brand-card bg-slate-800 flex items-center justify-center text-[8px] font-bold text-slate-400 italic">
                    {linkedKpi ? "DATA" : "MAN"}
                  </div>
                  <span className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">
                    {linkedKpi ? "Auto-Sync Active" : "Manual Tracking"}
                  </span>
                </div>
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover:text-brand-primary transition-colors flex items-center gap-1">
                  Details <ChevronRight size={12} />
                </div>
              </div>
            </div>
          );
        })}

        {goals.length === 0 && (
          <div className="col-span-full py-20 border-2 border-dashed border-slate-800 rounded-3xl flex flex-col items-center justify-center text-slate-600">
            <AlertCircle size={40} className="mb-4 opacity-20" />
            <p className="font-bold uppercase tracking-widest text-sm">No Active Objectives Found</p>
          </div>
        )}
      </div>

      <AddGoalModal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setSelectedGoal(null);
        }} 
        editData={selectedGoal} 
      />
    </>
  );
}