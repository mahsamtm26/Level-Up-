import React, { useState } from 'react';
import useGoalStore from '../../../store/useGoalStore';
import { Plus, Target, Flag, Tag } from 'lucide-react';

export default function AddTask() {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('Work');
  const [goalId, setGoalId] = useState('');

  // Accessing task-related functions and data from the global store
  const { addTask, goals } = useGoalStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    addTask({ 
      title, 
      priority, 
      category,
      goalId: goalId ? Number(goalId) : null 
    });

    //reset form fields after submission
    setTitle('');
    setGoalId('');
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="p-6 bg-brand-dark/50 border-t border-brand-border space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500"
    >
      {/* Task Input */}
      <div className="relative">
        <input 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What's the next focus?..."
          className="w-full bg-transparent text-white placeholder:text-slate-600 outline-none text-sm font-bold pr-10"
        />
        <Plus className="absolute right-0 top-1/2 -translate-y-1/2 text-brand-primary opacity-50" size={18} />
      </div>
      
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div className="flex flex-wrap gap-2">
          {/* Goal Link Selector */}
          <div className="flex items-center gap-2 px-2 bg-slate-800/50 rounded-lg border border-brand-border">
            <Target size={12} className="text-slate-500" />
            <select 
              value={goalId} 
              onChange={(e) => setGoalId(e.target.value)}
              className="bg-transparent text-[10px] font-black text-slate-400 p-1.5 outline-none cursor-pointer uppercase tracking-tighter"
            >
              <option value="">No Linked Goal</option>
              {goals.map(g => (
                <option key={g.id} value={g.id}>{g.title}</option>
              ))}
            </select>
          </div>

          {/* Priority Select */}
          <div className="flex items-center gap-2 px-2 bg-slate-800/50 rounded-lg border border-brand-border">
            <Flag size={12} className="text-slate-500" />
            <select 
              value={priority} 
              onChange={(e) => setPriority(e.target.value)}
              className="bg-transparent text-[10px] font-black text-slate-400 p-1.5 outline-none cursor-pointer uppercase tracking-tighter"
            >
              <option value="High">High Priority</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* Category Select */}
          <div className="flex items-center gap-2 px-2 bg-slate-800/50 rounded-lg border border-brand-border">
            <Tag size={12} className="text-slate-500" />
            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              className="bg-transparent text-[10px] font-black text-slate-400 p-1.5 outline-none cursor-pointer uppercase tracking-tighter"
            >
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Study">Study</option>
            </select>
          </div>
        </div>

        <button 
          type="submit"
          disabled={!title.trim()}
          className="bg-brand-primary hover:bg-blue-600 disabled:opacity-30 disabled:hover:bg-brand-primary text-white p-2 rounded-xl transition-all active:scale-90 shadow-lg shadow-brand-primary/20"
        >
          <Plus size={20} strokeWidth={3} />
        </button>
      </div>
    </form>
  );
}