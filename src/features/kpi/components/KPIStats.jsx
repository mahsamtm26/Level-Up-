import React, { useState } from 'react';
import useGoalStore from '../../../store/useGoalStore';
import AddKPIModal from './AddKPIModal';
import { Plus, Minus, Trash2, Edit3 } from 'lucide-react';

export default function KPIStats() {
  const [isModalOpen, setIsModalOpen] = useState(false); //state to control the visibility of the Add/Edit KPI modal
  const [editData, setEditData] = useState(null);//state to hold the KPI being edited (null when creating a new KPI)
  const { kpis, incrementKPI, decrementKPI, deleteKPI, updateGoalDetails } = useGoalStore();//accessing KPIs and related functions from the global store

  // Function to handle the edit button click, which sets the selected KPI and opens the modal in edit mode
  const handleEditName = (id, oldName) => {
    const newName = prompt("Enter new metric name:", oldName);
    if (newName && newName.trim() !== "") {
      // If a new name is provided, we update the KPI's name in the global store. This is done by mapping over the existing KPIs and replacing the name of the matching KPI with the new name.
      useGoalStore.setState((state) => ({
        kpis: state.kpis.map(k => k.id === id ? { ...k, name: newName } : k)
      }));
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const percentage = Math.min(Math.round((kpi.current / kpi.target) * 100), 100);
          
          return (
            <div 
              key={kpi.id} 
              className="bg-brand-card border border-brand-border p-5 rounded-3xl hover:border-brand-primary/40 transition-all group relative overflow-hidden shadow-xl"
            >
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] truncate mr-2">
                    {kpi.name}
                  </span>
                  
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <button 
                      onClick={() => { setEditData(kpi); setIsModalOpen(true); }}
                      className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-blue-400 transition-colors"
                    >
                      <Edit3 size={12} />
                    </button>
                    <button 
                      onClick={() => confirm("Are you sure?") && deleteKPI(kpi.id)}
                      className="p-1.5 hover:bg-red-500/10 rounded-lg text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-white tracking-tighter">
                      {kpi.current}
                    </span>
                    <span className="text-slate-500 text-[10px] font-bold italic uppercase">
                      / {kpi.target} {kpi.unit}
                    </span>
                  </div>

                  <div className="flex items-center bg-slate-900/80 rounded-xl border border-brand-border p-1 shadow-inner">
                    <button 
                      onClick={() => decrementKPI(kpi.id)}
                      className="p-1.5 hover:text-white text-slate-500 transition-all active:scale-75"
                    >
                      <Minus size={14} />
                    </button>
                    <div className="w-px h-3 bg-brand-border mx-1" />
                    <button 
                      onClick={() => incrementKPI(kpi.id)}
                      className="p-1.5 hover:text-brand-primary text-slate-500 transition-all active:scale-125"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-[9px] font-black uppercase tracking-widest">
                    <span className="text-brand-primary">{percentage}%</span>
                    <span className="text-slate-600">Growth</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-900/50 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="h-full bg-gradient-to-r from-brand-primary to-cyan-400 shadow-[0_0_10px_#3b82f6] transition-all duration-700 ease-out" 
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <button 
          onClick={() => setIsModalOpen(true)}
          className="border-2 border-dashed border-slate-800 rounded-3xl flex flex-col items-center justify-center p-6 group hover:border-brand-primary/50 hover:bg-brand-primary/5 transition-all duration-500"
        >
          <div className="w-10 h-10 rounded-xl bg-slate-900 border border-brand-border flex items-center justify-center mb-3 text-slate-500 group-hover:text-brand-primary group-hover:rotate-90 transition-all">
            <Plus size={20} />
          </div>
          <span className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em] group-hover:text-slate-300">
            Add New Metric
          </span>
        </button>
      </div>

     <AddKPIModal 
  isOpen={isModalOpen} 
  onClose={() => { setIsModalOpen(false); setEditData(null); }} 
  editData={editData} 
/>
    </>
  );
}