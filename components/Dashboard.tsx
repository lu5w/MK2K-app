
import React, { useMemo } from 'react';
import { DailyLog, User, HabitDefinition } from '../types';
import { STAGES } from '../constants';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  habits: HabitDefinition[];
  logs: DailyLog[];
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ habits, logs, user }) => {
  const totalDays = logs.length;
  
  // Calculate specific habit counts for charts
  const habitsCount = useMemo(() => {
    return logs.reduce((acc, log) => {
      Object.entries(log.habits).forEach(([key, val]) => {
        if (val) acc[key] = (acc[key] || 0) + 1;
      });
      return acc;
    }, {} as Record<string, number>);
  }, [logs]);

  const chartData = habits.map(h => ({
    name: h.label,
    count: habitsCount[h.key] || 0
  }));

  // Calculate Stage Progression based on joinedAt
  const progression = useMemo(() => {
    const joined = new Date(user.joinedAt).getTime();
    const now = new Date().getTime();
    const daysSinceJoin = Math.floor((now - joined) / (1000 * 3600 * 24)) + 1;
    
    // Each stage is roughly 91 days (3 months)
    const currentStageIdx = Math.min(3, Math.floor(daysSinceJoin / 91));
    const stageDaysPassed = daysSinceJoin % 91;
    const stageProgress = Math.min(100, Math.round((stageDaysPassed / 91) * 100));
    const yearProgress = Math.min(100, Math.round((daysSinceJoin / 365) * 100));

    return { currentStageIdx, stageProgress, yearProgress, daysSinceJoin };
  }, [user.joinedAt]);

  const COLORS = ['#3b82f6', '#f43f5e', '#06b6d4', '#6366f1', '#f59e0b', '#10b981'];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'سلسلة أيامك', value: user.streak, icon: '🔥', color: 'text-orange-500' },
          { label: 'أيام الالتزام', value: totalDays, icon: '🗓️', color: 'text-blue-500' },
          { label: 'إنجاز السنة', value: `${progression.yearProgress}%`, icon: '📈', color: 'text-indigo-500' },
          { label: 'يوم في الرحلة', value: progression.daysSinceJoin, icon: '🚀', color: 'text-emerald-500' }
        ].map((stat, i) => (
          <div key={i} className="glass p-6 rounded-[2rem] apple-shadow text-center flex flex-col items-center">
            <span className="text-3xl mb-3">{stat.icon}</span>
            <span className={`text-3xl font-black ${stat.color}`}>{stat.value}</span>
            <span className="text-[10px] font-extrabold uppercase text-slate-400 mt-1 tracking-widest">{stat.label}</span>
          </div>
        ))}
      </div>

      <div className="glass p-8 rounded-[2.5rem] apple-shadow">
        <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
          <span className="w-2 h-8 bg-blue-500 rounded-full"></span> تفاعل العادات
        </h3>
        {habits.length > 0 ? (
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontWeight: 700, fontSize: 12}} />
                <YAxis hide />
                <Tooltip 
                  cursor={{fill: 'transparent'}} 
                  contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', padding: '16px' }}
                />
                <Bar dataKey="count" radius={[12, 12, 12, 12]} barSize={40}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-center text-slate-400 py-10 font-bold">لا توجد عادات لعرضها حالياً.</p>
        )}
      </div>

      <div className="glass p-8 rounded-[2.5rem] apple-shadow">
        <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
          <span className="w-2 h-8 bg-indigo-500 rounded-full"></span> جدول مراحل السنة
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STAGES.map((stage, idx) => {
            const isCurrent = idx === progression.currentStageIdx;
            const isPast = idx < progression.currentStageIdx;
            
            return (
              <div key={idx} className={`p-6 rounded-3xl border-2 transition-all ${isCurrent ? 'bg-indigo-50 border-indigo-100' : 'bg-white/50 border-transparent'}`}>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg ${isCurrent ? 'bg-indigo-600 text-white' : isPast ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'}`}>
                    المرحلة {idx + 1} {isPast && '✓'}
                  </span>
                  <span className="text-xs font-bold text-slate-400">{stage.duration}</span>
                </div>
                <h4 className="text-lg font-black text-slate-900">{stage.name}</h4>
                <p className="text-xs font-medium text-slate-500 mt-1">{stage.goal}</p>
                {isCurrent && (
                  <div className="mt-4">
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1">
                      <span>التقدم</span>
                      <span>{progression.stageProgress}%</span>
                    </div>
                    <div className="h-2 bg-indigo-200/50 rounded-full overflow-hidden">
                      <div 
                        className="bg-indigo-600 h-full rounded-full shadow-lg shadow-indigo-500/20 transition-all duration-1000"
                        style={{ width: `${progression.stageProgress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
