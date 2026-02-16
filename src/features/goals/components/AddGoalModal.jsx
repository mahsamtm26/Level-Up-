import React, { useState, useEffect } from 'react';
import useGoalStore from '../../../store/useGoalStore';
import { X, Target, Calendar, Flag, Zap } from 'lucide-react';

export default function AddGoalModal({ isOpen, onClose, editData = null }) {
  // Accessing goal-related functions and data from the global store
  const { addGoal, updateGoalDetails, kpis } = useGoalStore();
  
  const [title, setTitle] = useState(''); //state for the goal title input
  const [deadline, setDeadline] = useState(''); //state for the goal deadline input (date string)
  const [status, setStatus] = useState('On Track'); //state for the goal status dropdown (default to 'On Track')
  const [linkedKpiId, setLinkedKpiId] = useState(''); //state for the selected KPI to link with this goal (stores KPI ID)

  // Effect to populate form fields when editing an existing goal, or reset them when opening for a new goal

  useEffect(() => {
    if (editData) {
      setTitle(editData.title || '');
      setDeadline(editData.deadline || '');
      setStatus(editData.status || 'On Track');
      setLinkedKpiId(editData.linkedKpiId || ''); //pre-select the linked KPI in the dropdown if it exists
    } else {
      setTitle('');
      setDeadline('');
      setStatus('On Track');
      setLinkedKpiId('');
    }
  }, [editData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault(); 
    
    // Basic validation to ensure title is not empty before submitting
    if (!title.trim()) {
      alert("Please enter a title for your objective.");
      return;
    }

    // Prepare the goal data object to be added or updated in the store, including the linked KPI if selected
    const goalData = {
      title,
      deadline,
      status,
      linkedKpiId: linkedKpiId ? Number(linkedKpiId) : null,
    };

    // If editData exists, we are updating an existing goal, otherwise we are adding a new goal. The store functions will handle the logic accordingly.
    if (editData) {
      updateGoalDetails(editData.id, goalData);
    } else {
      addGoal({
        ...goalData,
        progress: 0,
        subTasks: [],
        pinned: false
      });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative bg-brand-card border border-brand-border w-full max-w-lg rounded-[2.5rem] shadow-2xl p-8 animate-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="mb-8">
          <h2 className="text-2xl font-black text-white italic flex items-center gap-3">
            <Target className="text-brand-primary" />
            {editData ? 'UPDATE STRATEGY' : 'NEW STRATEGIC GOAL'}
          </h2>
          <p className="text-xs text-slate-500 mt-2 font-bold uppercase tracking-widest">
            {editData ? 'Modify your tactical direction' : 'Define your next milestone'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Objective Title</label>
            <input 
              autoFocus
              className="w-full bg-slate-900/50 border border-brand-border rounded-2xl px-5 py-4 text-white focus:border-brand-primary outline-none transition-all"
              placeholder="e.g. Master React 19 & Next.js"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-brand-primary uppercase tracking-widest ml-2 flex items-center gap-2">
              <Zap size={10} fill="currentColor" /> Connect to Strategic Metric
            </label>
            <div className="relative">
              <select 
                className="w-full bg-slate-900/50 border border-brand-border rounded-2xl px-5 py-4 text-white text-sm focus:border-brand-primary outline-none appearance-none"
                value={linkedKpiId}
                onChange={(e) => setLinkedKpiId(e.target.value)}
              >
                <option value="">Manual Tracking (No KPI)</option>
                {kpis.map(kpi => (
                  <option key={kpi.id} value={kpi.id}>
                    {kpi.name} ({kpi.current}/{kpi.target} {kpi.unit})
                  </option>
                ))}
              </select>
              <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                <ChevronRight size={16} className="rotate-90" />
              </div>
            </div>
            <p className="text-[9px] text-slate-600 px-2 italic">
              * Connecting to a KPI will automate progress calculation based on its value.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Target Date</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input 
                  type="date"
                  className="w-full bg-slate-900/50 border border-brand-border rounded-2xl pl-12 pr-4 py-4 text-white text-sm focus:border-brand-primary outline-none [color-scheme:dark]"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Status</label>
              <div className="relative">
                <Flag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <select 
                  className="w-full bg-slate-900/50 border border-brand-border rounded-2xl pl-12 pr-4 py-4 text-white text-sm focus:border-brand-primary outline-none appearance-none"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="On Track">On Track</option>
                  <option value="In Progress">In Progress</option>
                  <option value="At Risk">At Risk</option>
                </select>
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-brand-primary hover:bg-blue-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-brand-primary/20 transition-all active:scale-[0.98] uppercase tracking-[0.2em] text-xs mt-4"
          >
            {editData ? 'Save Changes' : 'Deploy Objective'}
          </button>
        </form>
      </div>
    </div>
  );
}

// Simple ChevronRight icon component for dropdown indicators
const ChevronRight = ({ size, className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} height={size} 
    viewBox="0 0 24 24" fill="none" 
    stroke="currentColor" strokeWidth="2" 
    strokeLinecap="round" strokeLinejoin="round" 
    className={className}
  >
    <path d="m9 18 6-6-6-6"/>
  </svg>
);