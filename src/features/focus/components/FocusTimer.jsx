import React, { useState, useEffect } from 'react';
import { Play, Square, Timer, Award } from 'lucide-react';
import useGoalStore from '../../../store/useGoalStore';

export default function FocusTimer() {
  const [seconds, setSeconds] = useState(0); //total seconds elapsed in current focus session
  const [isActive, setIsActive] = useState(false); //whether the timer is currently running or paused
  const addFocusSession = useGoalStore(state => state.addFocusSession); //function to log focus session in global store

  // Effect to handle timer logic: starts counting when active, stops and resets when not active
  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const toggleTimer = () => setIsActive(!isActive);

  // Function to stop the timer, log the session if it has any duration, and reset the timer state
  const stopTimer = () => {
    const minutes = Math.floor(seconds / 60);
    if (minutes > 0) {
      addFocusSession(minutes);
      alert(`Focus Session Saved: ${minutes} minutes`);
    }
    setSeconds(0);
    setIsActive(false);
  };

  // Helper function to format seconds into HH:MM:SS format for display
  const formatTime = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-brand-card border border-brand-border rounded-3xl p-4 flex items-center justify-between shadow-2xl backdrop-blur-md">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-brand-primary/10 rounded-2xl text-brand-primary animate-pulse">
          <Timer size={24} />
        </div>
        <div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Focus Mode</p>
          <div className="text-2xl font-mono font-black text-white tracking-widest">
            {formatTime(seconds)}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button 
          onClick={toggleTimer}
          className={`p-4 rounded-2xl transition-all ${isActive ? 'bg-orange-500/20 text-orange-500' : 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20'}`}
        >
          {isActive ? <Square size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
        </button>
        {seconds > 0 && !isActive && (
          <button onClick={stopTimer} className="p-4 bg-green-500 text-white rounded-2xl hover:scale-105 transition-all">
            <Award size={20} />
          </button>
        )}
      </div>
    </div>
  );
}