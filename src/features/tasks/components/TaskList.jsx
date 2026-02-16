import React, { useState } from 'react';
import useGoalStore from '../../../store/useGoalStore';
import { CheckCircle2, Circle, Trash2, Filter, Target } from 'lucide-react';

export default function TaskList() {
  const { tasks, toggleTask, deleteTask, goals } = useGoalStore();
  const [filter, setFilter] = useState('All');

  // To optimize performance, we filter the tasks array once based on the selected filter, instead of applying filters during rendering. This way, we only compute the filtered list when the filter changes, and the rendering logic can focus on displaying the already filtered tasks.
  const filteredTasks = tasks.filter(t => {
  if (t.goalId && t.isDaily !== true) {
    return false;
  }

  //filtering logic based on the selected filter. This checks the filter state and returns true for tasks that match the criteria of the selected filter, allowing them to be included in the filteredTasks array.
  if (filter === 'All') return true;
  if (filter === 'Completed') return t.completed;
  if (['High', 'Medium', 'Low'].includes(filter)) return t.priority === filter;
  if (['Work', 'Personal', 'Study'].includes(filter)) return t.category === filter;
  return true;
});

  return (
    <div className="flex flex-col h-full">
      
      <div className="p-4 border-b border-brand-border flex items-center gap-2 overflow-x-auto no-scrollbar">
        <Filter size={12} className="text-slate-500 shrink-0" />
        {['All', 'High', 'Work', 'Completed'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest transition-all shrink-0 ${
              filter === f 
                ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' 
                : 'bg-slate-800 text-slate-500 hover:text-slate-300'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3">
        {filteredTasks.map(task => {
          const linkedGoal = goals.find(g => g.id === task.goalId);

          return (
            <div 
              key={task.id} 
              className="group flex items-center justify-between p-4 bg-brand-card/50 border border-brand-border rounded-2xl hover:border-brand-primary/30 transition-all"
            >
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => toggleTask(task.id)} 
                  className="transition-transform active:scale-75"
                >
                  {task.completed ? 
                    <CheckCircle2 className="text-brand-primary" size={20} /> : 
                    <Circle className="text-slate-700 group-hover:text-slate-500" size={20} />
                  }
                </button>
                
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm font-bold ${task.completed ? 'line-through text-slate-600' : 'text-slate-200'}`}>
                      {task.title}
                    </p>
                    
                    {linkedGoal && (
                      <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-brand-primary/10 border border-brand-primary/20">
                        <Target size={10} className="text-brand-primary" />
                        <span className="text-[8px] font-black text-brand-primary uppercase tracking-tighter">
                          {linkedGoal.title}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <span className={`text-[8px] font-black px-1.5 py-0.5 rounded ${
                      task.priority === 'High' ? 'bg-red-500/10 text-red-500' : 'bg-slate-800 text-slate-500'
                    }`}>
                      {task.priority}
                    </span>
                    <span className="text-[8px] font-black px-1.5 py-0.5 rounded bg-brand-primary/10 text-brand-primary uppercase">
                      {task.category}
                    </span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => deleteTask(task.id)} 
                className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-red-500 transition-all p-2"
              >
                <Trash2 size={16} />
              </button>
            </div>
          );
        })}

        {filteredTasks.length === 0 && (
          <div className="text-center py-20 text-slate-600 text-[10px] font-black uppercase tracking-[0.2em] opacity-30">
            No tasks found
          </div>
        )}
      </div>
    </div>
  );
}