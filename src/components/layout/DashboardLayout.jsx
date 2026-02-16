import React from 'react';
import Sidebar from './Sidebar';

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-brand-dark text-slate-200 antialiased font-sans">
      {/* sidebar at left */}
      <Sidebar />

      {/* main content area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        

        {/* header */}
        <header className="h-20 flex items-center justify-between px-10 border-b border-brand-border bg-brand-dark/30 backdrop-blur-xl sticky top-0 z-10">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">
              LEVEL UP
            </span>
            <h2 className="text-sm font-semibold text-white tracking-wide">
              Strategic Control Center
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-col text-right">
              <span className="text-xs text-slate-500 font-mono italic">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-800 border border-brand-border flex items-center justify-center text-brand-primary font-bold shadow-inner">
              GS
            </div>
          </div>
        </header>

      
        <main className="flex-1 overflow-y-auto px-10 py-10 custom-scrollbar">
          <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-top-2 duration-700">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;