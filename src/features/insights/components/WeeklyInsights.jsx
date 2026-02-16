import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import useGoalStore from '../../../store/useGoalStore';

export default function WeeklyAnalytics() {
  const { tasks } = useGoalStore();

  // آماده‌سازی داده‌ها برای ۷ روز اخیر
  const data = React.useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return {
        dayName: days[d.getDay()],
        fullDate: d.toISOString().split('T')[0],
        count: 0
      };
    }).reverse();

    // شمارش تسک‌های انجام شده در هر روز
    tasks.forEach(task => {
      if (task.completed && task.completedDate) {
        const dateStr = task.completedDate.split('T')[0];
        const dayEntry = last7Days.find(d => d.fullDate === dateStr);
        if (dayEntry) dayEntry.count += 1;
      }
    });

    return last7Days;
  }, [tasks]);

  return (
    <div className="bg-brand-card/20 border border-brand-border rounded-4xl p-6 h-75 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Performance Index</h3>
          <p className="text-lg font-black text-white italic">WEEKLY ACTIVITY</p>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-black text-brand-primary bg-brand-primary/10 px-2 py-1 rounded">LIVE FEED</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height="80%">
        <BarChart data={data}>
          <XAxis 
            dataKey="dayName" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#475569', fontSize: 10, fontWeight: 'bold' }} 
          />
          <Tooltip 
            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: '10px' }}
          />
          <Bar dataKey="count" radius={[4, 4, 4, 4]}>
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.count > 0 ? 'var(--brand-primary)' : '#1e293b'} 
                fillOpacity={0.8}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}