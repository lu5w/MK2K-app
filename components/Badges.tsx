
import React from 'react';
import { DailyLog, User, HabitDefinition } from '../types';

interface BadgesProps {
  logs: DailyLog[];
  habits: HabitDefinition[];
  user: User;
}

const Badges: React.FC<BadgesProps> = ({ logs, habits, user }) => {
  // Real-time badge calculation
  const badges = [
    { 
      title: 'البداية القوية', 
      desc: 'أول يوم التزام كامل', 
      icon: '🌱', 
      current: logs.length > 0 ? 1 : 0, 
      threshold: 1 
    },
    { 
      title: 'وحش الجيم', 
      desc: 'الذهاب للجيم 20 مرة', 
      icon: '🏋️', 
      current: logs.filter(l => l.habits['gym']).length, 
      threshold: 20 
    },
    { 
      title: 'رئتين نظيفتين', 
      desc: '30 يوم بدون تدخين', 
      icon: '🫁', 
      current: logs.filter(l => l.habits['smoking']).length, 
      threshold: 30 
    },
    { 
      title: 'منضبط حديدي', 
      desc: 'سلسلة 7 أيام متواصلة', 
      icon: '⛓️', 
      current: user.streak, 
      threshold: 7 
    },
    { 
      title: 'خبير تطوير', 
      desc: '15 يوم تطوير ذات', 
      icon: '🧠', 
      current: logs.filter(l => l.habits['self_dev']).length, 
      threshold: 15 
    },
    { 
      title: 'سمكة الصحراء', 
      desc: 'شرب لترات كافية لـ 50 يوم', 
      icon: '🐫', 
      current: logs.filter(l => l.habits['water']).length, 
      threshold: 50 
    },
  ];

  const unlockedCount = badges.filter(b => b.current >= b.threshold).length;
  const rank = unlockedCount > 4 ? 'منضبط محترف 🥇' : unlockedCount > 2 ? 'منضبط متقدم 🥈' : 'منضبط مبتدئ 🥉';

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="glass p-8 rounded-[2.5rem] apple-shadow">
        <h3 className="text-2xl font-black text-slate-900 mb-10 flex items-center gap-3">
          <span className="w-2 h-8 bg-rose-500 rounded-full"></span> خزنة الأوسمة
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
          {badges.map((badge, idx) => {
            const isUnlocked = badge.current >= badge.threshold;
            const progress = Math.min(100, Math.round((badge.current / badge.threshold) * 100));
            
            return (
              <div key={idx} className={`flex flex-col items-center p-6 rounded-[2rem] border-2 transition-all duration-500 ${
                isUnlocked ? 'bg-white border-blue-100 shadow-xl shadow-blue-500/5 scale-105' : 'bg-slate-50/50 border-transparent opacity-60 grayscale'
              }`}>
                <div className={`text-5xl mb-4 transition-transform duration-500 ${isUnlocked ? 'scale-110' : ''}`}>
                  {badge.icon}
                </div>
                <h4 className="font-bold text-slate-800 text-center text-sm">{badge.title}</h4>
                <p className="text-[10px] font-medium text-slate-400 text-center mt-1 leading-tight">{badge.desc}</p>
                
                <div className="mt-4 w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${isUnlocked ? 'bg-blue-500' : 'bg-slate-400'}`}
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <span className="text-[10px] font-black text-slate-400 mt-2 uppercase tracking-tighter">
                  {badge.current} / {badge.threshold}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <h4 className="text-3xl font-black mb-3">إنجازاتك تتحدث عنك!</h4>
        <p className="text-slate-400 font-bold mb-8 max-w-sm mx-auto">كل يوم تلتزم فيه هو استثمار في مستقبلك. لا تتوقف!</p>
        <div className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 font-black text-xl">
           <span className="text-2xl">🎖️</span> أنت الآن: {rank}
        </div>
      </div>
    </div>
  );
};

export default Badges;
