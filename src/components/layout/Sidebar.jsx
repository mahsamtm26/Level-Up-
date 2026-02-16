import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useGoalStore from '../../store/useGoalStore';
import { 
  LayoutDashboard, 
  Settings, 
  ChevronRight, 
  LogOut, 
  Zap,
  Palette,
  Check,
  ChevronUp
} from 'lucide-react';

// Define available themes with their corresponding colors and names
const themes = [
  { id: 'default', color: '#3b82f6', name: 'Midnight' },
  { id: 'emerald', color: '#10b981', name: 'Emerald' },
  { id: 'royal', color: '#8b5cf6', name: 'Royal' },
  { id: 'rose', color: '#f43f5e', name: 'Rose' },
];

export default function Sidebar() {
  const [isThemeOpen, setIsThemeOpen] = useState(false); //state to control theme dropdown visibility
  const dropdownRef = useRef(null); //ref for detecting clicks outside the theme dropdown
  const navigate = useNavigate(); //hook for programmatic navigation
  const location = useLocation(); //hook to get current location for active link styling
  
  const { goals, setTheme, currentTheme } = useGoalStore(); //access goals and theme-related functions from the global store

  const isActive = (path) => location.pathname === path; //function to check if a given path is the current active route for styling purposes
  const activeTheme = themes.find(t => t.id === currentTheme) || themes[0]; //get the currently active theme object for displaying its name and color in the sidebar

  // Effect to close theme dropdown when clicking outside of it
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsThemeOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <aside className="w-72 h-screen bg-brand-dark border-r border-brand-border flex flex-col sticky top-0 z-100">
      
      {/* logo */}
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/20 transition-all duration-500">
            <Zap className="text-white fill-white" size={20} />
          </div>
          <div>
            <h2 className="text-white font-black tracking-tighter leading-none">STRATEGIC</h2>
            <span className="text-brand-primary text-[10px] font-bold tracking-[0.3em]">OS v1.0</span>
          </div>
        </div>
      </div>

      {/* navbar */}
      <nav className="flex-1 px-4 space-y-8 overflow-y-auto custom-scrollbar">
        <div>
          <p className="px-4 text-[10px] font-black text-slate-600 uppercase tracking-widest mb-4">Main Menu</p>
          <button 
            onClick={() => navigate('/')}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
              isActive('/') ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/20' : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'
            }`}
          >
            <div className="flex items-center gap-3">
              <LayoutDashboard size={18} />
              <span className="text-sm font-bold">Dashboard</span>
            </div>
            {isActive('/') && <div className="w-1.5 h-1.5 rounded-full bg-brand-primary shadow-[0_0_10px_var(--color-brand-primary)] animate-pulse" />}
          </button>
        </div>

        {/* list of goals */}
        <div>
          <div className="px-4 flex justify-between items-center mb-4">
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Active Objectives</p>
            <span className="bg-slate-800 text-slate-400 text-[10px] px-2 py-0.5 rounded-full font-bold">
              {goals.length}
            </span>
          </div>
        
          <div className="space-y-1">
            {goals.map((goal) => (
              <button
                key={goal.id}
                onClick={() => navigate(`/goal/${goal.id}`)}
                className={`w-full group flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${
                  isActive(`/goal/${goal.id}`) 
                    ? 'bg-white/5 text-white border border-white/10' 
                    : 'text-slate-500 hover:text-slate-300 border border-transparent hover:bg-white/5'
                }`}
              >
                <div className={`w-1.5 h-4 rounded-full transition-colors ${
                  goal.status === 'At Risk' ? 'bg-orange-500' : 'bg-brand-accent'
                }`} />
                <span className="text-xs font-bold truncate flex-1 text-left">{goal.title}</span>
                <ChevronRight size={12} className={`opacity-0 group-hover:opacity-100 transition-all ${
                    isActive(`/goal/${goal.id}`) ? 'opacity-100 translate-x-1' : ''
                }`} />
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* theme*/}
      <div className="px-4 mb-2 relative" ref={dropdownRef}>
        <p className="px-4 text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3 flex items-center gap-2">
          <Palette size={12} /> System Appearance
        </p>
        
        <button 
          onClick={() => setIsThemeOpen(!isThemeOpen)}
          className={`w-full flex items-center justify-between p-3 rounded-2xl border transition-all duration-300 ${
            isThemeOpen ? 'bg-white/10 border-white/20' : 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/10'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full shadow-[0_0_8px] shadow-current" style={{ color: activeTheme.color, backgroundColor: activeTheme.color }} />
            <span className="text-[10px] font-black uppercase text-white tracking-widest">{activeTheme.name}</span>
          </div>
          <ChevronUp size={14} className={`text-slate-500 transition-transform duration-300 ${isThemeOpen ? 'rotate-180' : ''}`} />
        </button>

        {/*Floating Menu*/}
        {isThemeOpen && (
          <div className="absolute bottom-[calc(100%+8px)] left-4 right-4 bg-[#0a0f1d]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-2 animate-in fade-in zoom-in-95 slide-in-from-bottom-4 duration-200">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setTheme(t.id);
                  setIsThemeOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${
                  currentTheme === t.id ? 'bg-brand-primary/10 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-4 rounded-full" style={{ backgroundColor: t.color }} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{t.name}</span>
                </div>
                {currentTheme === t.id && <Check size={12} className="text-brand-primary" />}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* profile */}
      <div className="p-4 border-t border-brand-border">
        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-primary to-blue-400 flex items-center justify-center text-xs font-black text-white shadow-lg shadow-brand-primary/10">
            AD
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-black text-white truncate leading-none mb-1">ADMIN USER</p>
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">Strategic Lead</p>
          </div>
          <button className="p-2 text-slate-600 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}