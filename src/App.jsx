import React, { useState, useMemo } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import useGoalStore from './store/useGoalStore';
import DashboardLayout from './components/layout/DashboardLayout';
import GoalsGrid from './features/goals/components/GoalsGrid';
import TaskList from './features/tasks/components/TaskList';
import AddTask from './features/tasks/components/AddTask';
import KPIStats from './features/kpi/components/KPIStats';
import AddGoalModal from './features/goals/components/AddGoalModal';
import GoalDetails from './features/goals/pages/GoalDetails';
import FocusTimer from './features/focus/components/FocusTimer';
import WeeklyInsights from './features/insights/components/WeeklyInsights';
import { Plus, LayoutDashboard, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';


const DashboardHome = ({ onOpenModal }) => {
  const navigate = useNavigate();
  const calculateEfficiency = useGoalStore((state) => state.calculateEfficiency);
  const goals = useGoalStore((state) => state.goals);
  const score = calculateEfficiency(); //efficiency score calculated based on the current state of goals and KPIs
  const pinnedGoals = goals.filter(g => g.pinned); //filtering pinned goals to show in the priority focus section

  // Memoized insight message based on the efficiency score, providing dynamic feedback to the user about their performance. This message updates whenever the score changes, giving users real-time insights into their strategic execution.
  const insightMessage = useMemo(() => {
    if (score >= 80) return "Legendary performance. Dominating strategic objectives.";
    if (score >= 50) return "Steady progress. Consistency is your hallmark.";
    return "System alert: Output below target. Review daily focus.";
  }, [score]);

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      
     
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-4">
          <FocusTimer />
        </div>
        
        <div className="lg:col-span-8 flex flex-col md:flex-row md:items-center justify-end gap-6">
          <div className="text-right">
            <div className="flex items-center justify-end gap-2 text-brand-primary mb-1">
              <LayoutDashboard size={12} />
              <span className="text-[9px] font-black uppercase tracking-[0.3em] opacity-60">
                Strategic OS v1.1
              </span>
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">
              Command <span className="text-brand-primary">Center</span>
            </h1>
          </div>

          <button 
            onClick={onOpenModal}
            className="group flex items-center justify-center gap-2 bg-brand-primary hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-bold text-xs transition-all active:scale-95 shadow-lg shadow-blue-500/20"
          >
            <Plus size={18} className="group-hover:rotate-90 transition-transform" />
            NEW OBJECTIVE
          </button>
        </div>
      </header>

      {/* kpi */}
      <KPIStats />

      {pinnedGoals.length > 0 && (
        <section className="space-y-4 animate-in slide-in-from-left-4 duration-500">
          <h2 className="text-[10px] font-black text-brand-primary flex items-center gap-2 px-1 tracking-[0.3em] uppercase opacity-80">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-ping" />
            Priority Focus
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {pinnedGoals.map(goal => (
              <div 
                key={goal.id}
                onClick={() => navigate(`/goal/${goal.id}`)}
                className="cursor-pointer group bg-brand-card/20 border border-brand-primary/20 p-4 rounded-2xl hover:border-brand-primary/60 transition-all backdrop-blur-md relative overflow-hidden"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-[10px] font-black text-white uppercase tracking-tight truncate w-3/4 group-hover:text-brand-primary transition-colors">
                    {goal.title}
                  </h4>
                  <span className="text-[10px] font-mono font-black text-brand-primary">{goal.progress}%</span>
                </div>
                
                <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-brand-primary shadow-[0_0_8px_rgba(59,130,246,0.6)] transition-all duration-1000"
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

     
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-5">
          <h2 className="text-xs font-black text-white flex items-center gap-2 px-1 tracking-widest uppercase opacity-70">
            <div className="w-1.5 h-4 bg-brand-primary rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
            Active Objectives
          </h2>
          <GoalsGrid />
        </div>

        <div className="lg:col-span-4 space-y-5">
          <h2 className="text-xs font-black text-white flex items-center gap-2 px-1 tracking-widest uppercase opacity-70">
            <div className="w-1.5 h-4 bg-brand-accent rounded-full shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
            Daily Focus
          </h2>
          <div className="bg-brand-card/30 border border-brand-border rounded-2xl overflow-hidden backdrop-blur-sm shadow-xl">
            <div className="max-h-[380px] overflow-y-auto custom-scrollbar">
              <TaskList />
            </div>
            <AddTask />
          </div>
        </div>
      </div>

     
      <section className="pt-8 border-t border-brand-border/40 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <WeeklyInsights />
          </div>
          
          <div className="bg-brand-card/50 border border-brand-border rounded-[2rem] p-6 flex flex-col justify-center items-center text-center shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-3 opacity-5">
              <Award size={60} />
            </div>
            
            <div className="relative mb-3">
               <Award className="text-brand-accent animate-pulse" size={32} />
               <div className="absolute inset-0 bg-brand-accent/20 blur-lg rounded-full" />
            </div>

            <h4 className="text-slate-500 font-black text-[10px] uppercase mb-1 tracking-widest">Efficiency</h4>
            <div className="text-3xl font-black text-white italic mb-3">{score}%</div>

            <p className="text-slate-500 text-[10px] leading-relaxed italic h-10 px-2">
              "{insightMessage}"
            </p>

            <div className="mt-4 w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5 p-0.5">
              <div 
                className="h-full bg-gradient-to-r from-brand-accent to-blue-500 rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(34,211,238,0.3)]" 
                style={{ width: `${score}%` }} 
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};


export default function App() {
  const currentTheme = useGoalStore(state => state.currentTheme);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Dynamically set the data-theme attribute on the root HTML element based on the currentTheme value from the Zustand store. This allows for seamless theme switching across the entire application, enabling dark mode, light mode, or any custom themes defined in the CSS. Whenever currentTheme changes, the effect runs and updates the attribute, ensuring that the UI reflects the selected theme immediately.
    document.documentElement.setAttribute('data-theme', currentTheme);
  }, [currentTheme]);

  return (
    <DashboardLayout>
      
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#0f172a',
            color: '#fff',
            border: '1px solid #1e293b',
            fontSize: '11px',
            borderRadius: '12px',
          },
        }}
      />

      <div className="max-w-7xl mx-auto pb-16 px-4">
        
        <Routes>
          <Route 
            path="/" 
            element={<DashboardHome onOpenModal={() => setIsModalOpen(true)} />} 
          />
          <Route 
            path="/goal/:id" 
            element={<GoalDetails />} 
          />
        </Routes>

        <AddGoalModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />

        <footer className="mt-16 pt-6 border-t border-brand-border/30 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] font-mono text-slate-700 tracking-[0.2em] uppercase">
          <div className="flex gap-6">
            <span className="flex items-center gap-2 opacity-50">
              <div className="w-1 h-1 bg-brand-primary rounded-full shadow-[0_0_5px_rgba(59,130,246,0.8)]" /> 
              REACT_19
            </span>
            <span className="flex items-center gap-2 opacity-50">
              <div className="w-1 h-1 bg-brand-accent rounded-full shadow-[0_0_5px_rgba(34,211,238,0.8)]" /> 
              ZUSTAND_CORE
            </span>
          </div>
          <div className="flex items-center gap-2 text-brand-accent font-black opacity-80">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-ping" />
            SYSTEM_READY_2026
          </div>
        </footer>
      </div>
    </DashboardLayout>
  );
}