
import React, { useState, useEffect } from 'react';
import { HabitKey, DailyLog, HabitDefinition } from '../types';
import { getMotivationalAdvice } from '../services/geminiService';

interface HabitTrackerProps {
  habits: HabitDefinition[];
  onSave: (date: string, habits: Record<HabitKey, boolean>) => void;
  logs: DailyLog[];
}

const HabitTracker: React.FC<HabitTrackerProps> = ({ habits, onSave, logs }) => {
  const today = new Date().toISOString().split('T')[0];
  const [selections, setSelections] = useState<Record<HabitKey, boolean>>({});
  const [advice, setAdvice] = useState<string>('');
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [savedToday, setSavedToday] = useState(false);

  useEffect(() => {
    const todayLog = logs.find(l => l.date === today);
    const initialSelections: Record<HabitKey, boolean> = {};
    habits.forEach(h => {
      initialSelections[h.key] = todayLog?.habits[h.key] || false;
    });
    setSelections(initialSelections);
    setSavedToday(!!todayLog);
  }, [logs, today, habits]);

  const toggleHabit = (key: HabitKey) => {
    if (savedToday) return;
    setSelections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    onSave(today, selections);
    setSavedToday(true);
    fetchAdvice();
  };

  const fetchAdvice = async () => {
    setLoadingAdvice(true);
    const completedLabels = habits
      .filter(h => selections[h.key])
      .map(h => h.label)
      .join('، ');
      
    const text = await getMotivationalAdvice({ 
      streak: logs.length > 0 ? 1 : 0, // Simplified streak for prompt if not computed yet
      totalDays: logs.length,
      habits: completedLabels || 'لم يتم إنجاز شيء بعد'
    });
    setAdvice(text);
    setLoadingAdvice(false);
  };

  const formattedDate = new Intl.DateTimeFormat('ar-SA', { 
    weekday: 'long', 
    day: 'numeric',
    month: 'long'
  }).format(new Date());

  const getHabitColor = (index: number, active: boolean) => {
    const colors = [
      active ? 'bg-blue-600' : 'bg-blue-50',
      active ? 'bg-slate-900' : 'bg-slate-100',
      active ? 'bg-cyan-600' : 'bg-cyan-50',
      active ? 'bg-indigo-600' : 'bg-indigo-50',
      active ? 'bg-orange-600' : 'bg-orange-50',
      active ? 'bg-emerald-600' : 'bg-emerald-50',
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex flex-col items-center text-center mt-4">
        <h2 className="text-4xl font-black text-slate-900 mb-2">{formattedDate}</h2>
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 glass rounded-full text-[10px] font-black uppercase text-slate-500 tracking-widest">MK2K Operational</span>
          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
          <span className="text-xs font-bold text-slate-600">اليوم {logs.length + 1}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {habits.map((habit, idx) => (
          <button 
            key={habit.key}
            onClick={() => toggleHabit(habit.key)}
            className={`relative group flex flex-col items-start p-6 rounded-[2.5rem] transition-all duration-500 border-2 active:scale-[0.98] ${
              selections[habit.key] 
                ? `${getHabitColor(idx, true)} border-transparent shadow-xl shadow-slate-200` 
                : 'bg-white/80 backdrop-blur-md border-transparent hover:border-slate-200 apple-shadow'
            } ${savedToday ? 'cursor-default' : 'cursor-pointer'}`}
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-4 transition-transform group-hover:scale-110 ${
              selections[habit.key] ? 'bg-white/20' : getHabitColor(idx, false)
            }`}>
              {habit.icon}
            </div>
            <div className="text-right">
              <h4 className={`text-xl font-extrabold transition-colors ${selections[habit.key] ? 'text-white' : 'text-slate-800'}`}>
                {habit.label}
              </h4>
              <p className={`text-xs font-medium transition-colors ${selections[habit.key] ? 'text-white/80' : 'text-slate-400'}`}>
                {habit.description}
              </p>
            </div>
            
            {selections[habit.key] && (
              <div className="absolute top-6 left-6 w-8 h-8 rounded-full bg-white text-slate-900 flex items-center justify-center text-sm shadow-sm animate-in zoom-in duration-300">
                ✓
              </div>
            )}
          </button>
        ))}
      </div>

      {habits.length > 0 && !savedToday && (
        <button 
          onClick={handleSave}
          className="w-full bg-slate-900 text-white h-16 rounded-3xl font-black text-xl hover:bg-black transition-all shadow-2xl shadow-black/10 active:scale-95"
        >
          حفظ إنجازات اليوم
        </button>
      )}

      {advice && (
        <div className="bg-white rounded-[2.5rem] p-8 apple-shadow border-2 border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          <div className="flex items-center gap-2 text-slate-900 mb-4 font-black tracking-wide">
            <span className="text-xl">🦾</span> MK2K الذكاء الاصطناعي
          </div>
          <p className="text-slate-700 font-bold text-lg md:text-xl leading-relaxed italic">"{advice}"</p>
        </div>
      )}

      {loadingAdvice && (
        <div className="flex justify-center items-center h-20">
          <div className="flex space-x-2 space-x-reverse">
            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-slate-600 rounded-full animate-bounce [animation-delay:0.2s]"></div>
            <div className="w-2 h-2 bg-slate-900 rounded-full animate-bounce [animation-delay:0.4s]"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HabitTracker;
