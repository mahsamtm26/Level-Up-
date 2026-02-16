import React, { useState, useEffect } from 'react';
import useGoalStore from '../../../store/useGoalStore';
import { X, BarChart3, ChevronDown, Target, Scale } from 'lucide-react';
import toast from 'react-hot-toast';

const COMMON_UNITS = ["hrs", "km", "qty", "pages", "tasks", "mins", "Custom..."];

export default function AddKPIModal({ isOpen, onClose, editData = null }) {
  // Accessing goal-related functions and data from the global store
  const { addKpiToGoal, goals } = useGoalStore();
  
  const [name, setName] = useState('');//state for the KPI name input
  const [target, setTarget] = useState('');//state for the KPI target value input
  const [selectedUnit, setSelectedUnit] = useState('hrs');//state for the selected unit from the dropdown (default to 'hrs')
  const [customUnit, setCustomUnit] = useState('');//state for the custom unit input, shown only when "Custom..." is selected in the dropdown
  const [goalId, setGoalId] = useState(''); //state for the selected strategic goal to link this KPI to (stores goal ID)
  const [weight, setWeight] = useState(1);  //state for the impact weight of the KPI (1-10 scale)

  // Effect to populate form fields when editing an existing KPI, or reset them when opening for a new KPI

  useEffect(() => {
    if (editData) {
      setName(editData.name);
      setTarget(editData.target);
      setWeight(editData.weight || 1);
      if (COMMON_UNITS.includes(editData.unit)) {
        setSelectedUnit(editData.unit);
      } else {
        setSelectedUnit("Custom...");
        setCustomUnit(editData.unit);
      }
    } else {
      setName('');
      setTarget('');
      setWeight(1);
      setGoalId('');
      setSelectedUnit('hrs');
      setCustomUnit('');
    }
  }, [editData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation to ensure required fields are filled before submitting
    if (!name || !target) {
        toast.error("Please fill name and target");
        return;
    }

    if (!editData && !goalId) {
        toast.error("Please select a Strategic Goal to link this metric");
        return;
    }

    const finalUnit = selectedUnit === "Custom..." ? customUnit : selectedUnit;

    if (editData) {
      //if editData exists, we are updating an existing KPI. We need to find the goal it is linked to and update the KPI within that goal's KPIs array. This is done by mapping over the goals and their KPIs, and replacing the matching KPI with the updated data.
      useGoalStore.setState((state) => ({
        kpis: state.kpis.map((k) => 
          k.id === editData.id 
            ? { ...k, name, target: Number(target), unit: finalUnit || 'units', weight: Number(weight) } 
            : k
        )
      }));
      toast.success("Metric updated");
    } else {
      // if editData does not exist, we are adding a new KPI. We call the addKpiToGoal function from the store, passing the selected goal ID and the new KPI data. The store function will handle adding the KPI to the correct goal and assigning it a unique ID.
      addKpiToGoal(Number(goalId), {
        name,
        target: Number(target),
        unit: finalUnit || 'units',
        weight: Number(weight),
        current: 0
      });
      toast.success("Strategic Metric Initialized");
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-brand-dark/90 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative bg-brand-card border border-brand-border w-full max-w-md rounded-[2.5rem] shadow-2xl p-8 animate-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors">
          <X size={20} />
        </button>

        <h2 className="text-xl font-black text-white italic mb-8 flex items-center gap-3 uppercase tracking-tighter">
          <BarChart3 className="text-brand-accent" /> 
          {editData ? 'Update Metric' : 'Connect Strategic Metric'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          
          {!editData && (
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2 flex items-center gap-1">
                <Target size={12} className="text-brand-accent"/> Select Objective
              </label>
              <div className="relative">
                <select 
                  className="w-full bg-slate-900/50 border border-brand-border rounded-2xl px-5 py-4 text-white text-sm focus:border-brand-accent outline-none appearance-none cursor-pointer"
                  value={goalId}
                  onChange={(e) => setGoalId(e.target.value)}
                >
                  <option value="" className="bg-slate-900 text-slate-500">Link to Goal...</option>
                  {goals.map(g => (
                    <option key={g.id} value={g.id} className="bg-slate-900">{g.title}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={16} />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Metric Name</label>
            <input 
              className="w-full bg-slate-900/50 border border-brand-border rounded-2xl px-5 py-4 text-white focus:border-brand-accent outline-none transition-all"
              placeholder="e.g. Sales Conversion"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Target</label>
              <input 
                type="number"
                className="w-full bg-slate-900/50 border border-brand-border rounded-2xl px-5 py-4 text-white focus:border-brand-accent outline-none"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Unit</label>
              <div className="relative">
                <select 
                  className="w-full bg-slate-900/50 border border-brand-border rounded-2xl px-5 py-4 text-white text-sm focus:border-brand-accent outline-none appearance-none cursor-pointer"
                  value={selectedUnit}
                  onChange={(e) => setSelectedUnit(e.target.value)}
                >
                  {COMMON_UNITS.map(u => <option key={u} value={u} className="bg-slate-900">{u}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={16} />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2 flex items-center gap-1">
              <Scale size={12} /> Impact Weight (1-10)
            </label>
            <input 
              type="range" min="1" max="10"
              className="w-full accent-brand-accent bg-slate-800 rounded-lg h-2"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
            <div className="flex justify-between text-[10px] font-bold text-brand-accent italic px-1">
              <span>Low Impact</span>
              <span>Weight: {weight}</span>
              <span>Critical</span>
            </div>
          </div>

          {selectedUnit === "Custom..." && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
              <input 
                className="w-full bg-slate-900/50 border border-brand-accent/30 rounded-2xl px-5 py-4 text-white focus:border-brand-accent outline-none"
                placeholder="Custom unit name..."
                value={customUnit}
                onChange={(e) => setCustomUnit(e.target.value)}
              />
            </div>
          )}

          <button type="submit" className="w-full bg-brand-accent hover:bg-cyan-500 text-brand-dark font-black py-4 rounded-2xl shadow-lg shadow-brand-accent/20 transition-all active:scale-95 uppercase text-xs tracking-[0.2em] mt-4">
            {editData ? 'Save Changes' : 'Deploy Strategic Metric'}
          </button>
        </form>
      </div>
    </div>
  );
}