import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useGoalStore from '../../../store/useGoalStore';
import { 
  ArrowLeft, CheckCircle2, Circle, Plus, Trash2, 
  ListTodo, Zap, Target, Calendar
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';

export default function GoalDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { goals, tasks, addTask, toggleTask, deleteTask, updateGoalDetails } = useGoalStore();
  
  const goal = goals.find(g => g.id === parseInt(id));
  
  // ۱. استخراج تسک‌های مربوط به این هدف
  const linkedTasks = useMemo(() => 
    tasks.filter(t => t.goalId === goal?.id), 
    [tasks, goal?.id]
  );

  // ۲. محاسبه داینامیک درصد پیشرفت (جایگزین عدد ثابت ۱۰۰)
  const calculatedProgress = useMemo(() => {
    if (linkedTasks.length === 0) return 0;
    const completed = linkedTasks.filter(t => t.completed).length;
    return Math.round((completed / linkedTasks.length) * 100);
  }, [linkedTasks]);

  // ۳. بروزرسانی درصد در استور (برای نمایش درست در GoalsGrid)
  React.useEffect(() => {
    if (goal && goal.progress !== calculatedProgress) {
      updateGoalDetails(goal.id, { progress: calculatedProgress });
    }
  }, [calculatedProgress, goal, updateGoalDetails]);

  const [newTaskTitle, setNewTaskTitle] = useState("");

  if (!goal) return <div className="p-20 text-center text-slate-500">Goal Not Found</div>;

  const handleFocusOnTask = (taskId) => {
    useGoalStore.setState((state) => ({
      tasks: state.tasks.map(t => t.id === taskId ? { ...t, isDaily: true } : t)
    }));
    toast.success("Added to Daily Focus", { icon: '🔥' });
  };

  const handleAddBacklogItem = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    
    addTask({ 
      title: newTaskTitle, 
      goalId: goal.id, 
      isDaily: false, 
      priority: 'Medium',
      category: 'Strategic'
    });
    setNewTaskTitle("");
  };

  const chartData = [
    { value: calculatedProgress }, 
    { value: 100 - calculatedProgress }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-10">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-500 hover:text-white transition-all text-[10px] font-black uppercase tracking-[0.3em]">
          <ArrowLeft size={14} /> Back
        </button>
        <div className="flex items-center gap-4">
            <div className="text-right">
                <p className="text-[10px] font-black text-slate-500 uppercase">Current Progress</p>
                <p className="text-xl font-black text-brand-primary">{calculatedProgress}%</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center">
                <Target className="text-brand-primary" size={24} />
            </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter mb-4">{goal.title}</h1>

          {/* BACKLOG SECTION */}
          <div className="bg-brand-card/20 border border-brand-border rounded-[2.5rem] p-8 backdrop-blur-md">
            <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
              <ListTodo size={14} className="text-brand-primary" /> Roadmap Backlog
            </h2>

            <form onSubmit={handleAddBacklogItem} className="flex gap-2 mb-8 bg-slate-950/40 p-2 rounded-2xl border border-white/5 focus-within:border-brand-primary/30 transition-all">
              <input 
                className="flex-1 bg-transparent px-4 py-2 text-sm text-white outline-none font-bold"
                placeholder="Break down this objective..."
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
              />
              <button type="submit" className="bg-white/5 hover:bg-white/10 text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase transition-all">
                ADD
              </button>
            </form>

            <div className="space-y-3">
              {linkedTasks.map((task) => (
                <div key={task.id} className="group flex items-center justify-between p-4 bg-slate-900/40 border border-white/5 rounded-2xl">
                  <div className="flex items-center gap-4">
                    <button onClick={() => toggleTask(task.id)}>
                      {task.completed ? <CheckCircle2 className="text-brand-primary" size={20} /> : <Circle className="text-slate-800" size={20} />}
                    </button>
                    <span className={`text-sm font-bold ${task.completed ? 'text-slate-600 line-through' : 'text-slate-200'}`}>
                      {task.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {!task.completed && !task.isDaily && (
                      <button 
                        onClick={() => handleFocusOnTask(task.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-brand-primary text-white rounded-xl text-[9px] font-black uppercase hover:scale-105 transition-all shadow-lg shadow-brand-primary/20"
                      >
                        <Zap size={12} fill="currentColor" /> Focus
                      </button>
                    )}
                    {task.isDaily && !task.completed && (
                        <span className="text-[8px] font-black text-brand-primary bg-brand-primary/10 px-3 py-1.5 rounded-lg border border-brand-primary/20 uppercase">Active Today</span>
                    )}
                    <button onClick={() => deleteTask(task.id)} className="p-2 text-slate-700 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SIDEBAR CHART */}
        <div className="col-span-12 lg:col-span-4">
          <div className="bg-brand-card/40 border border-brand-border rounded-[2.5rem] p-8 sticky top-6 text-center">
            <div className="h-48 relative flex items-center justify-center mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={chartData} innerRadius={60} outerRadius={75} paddingAngle={8} dataKey="value" stroke="none" animationDuration={1000}>
                    <Cell fill="var(--brand-primary)" />
                    <Cell fill="#0f172a" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-black text-white italic">{calculatedProgress}%</span>
                <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest mt-1">Completion</span>
              </div>
            </div>
            
            <div className="pt-6 border-t border-white/5 space-y-4">
                <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-500">
                    <span>Total Tasks</span>
                    <span className="text-white">{linkedTasks.length}</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-500">
                    <span>Completed</span>
                    <span className="text-brand-primary">{linkedTasks.filter(t => t.completed).length}</span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}