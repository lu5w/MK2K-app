
import React, { useMemo } from 'react';
import { MOCK_COMMUNITY_USERS } from '../constants';
import { User } from '../types';

interface CommunityProps {
  user: User;
}

const Community: React.FC<CommunityProps> = ({ user }) => {
  // Combine user with mocks for a dynamic leaderboard
  const leaderboard = useMemo(() => {
    const combined = [
      ...MOCK_COMMUNITY_USERS.map(u => ({ ...u, avatar: undefined })), // Mocks don't have avatars
      { id: user.id, name: `${user.name} (أنت)`, streak: user.streak, commitment: 100, avatar: user.avatar }
    ];
    return combined.sort((a, b) => b.streak - a.streak);
  }, [user]);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="glass p-8 rounded-[2.5rem] apple-shadow">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h3 className="text-2xl font-black text-slate-900 leading-tight">المتصدرون</h3>
            <p className="text-xs font-bold text-slate-400 mt-1">تنافس مع الأصدقاء في الانضباط</p>
          </div>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-blue-500/20 hover:scale-105 active:scale-95 transition-all">
            + دعوة صديق
          </button>
        </div>

        <div className="overflow-hidden">
          <table className="w-full text-right border-separate border-spacing-y-3">
            <thead>
              <tr className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
                <th className="pr-4 pb-2">الترتيب</th>
                <th className="pb-2">العضو</th>
                <th className="pb-2">السلسلة</th>
                <th className="pb-2 text-center">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((friend, idx) => (
                <tr key={friend.id} className={`group transition-all ${friend.id === user.id ? 'scale-105 z-10' : ''}`}>
                  <td className="py-4 pr-4 bg-white/50 first:rounded-r-[1.5rem] border-y border-r border-transparent group-hover:bg-white transition-colors">
                    <span className="font-black text-slate-300 text-lg">
                      {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                    </span>
                  </td>
                  <td className="py-4 bg-white/50 group-hover:bg-white transition-colors border-y border-transparent">
                    <div className="flex items-center gap-4">
                      {friend.avatar ? (
                        <img src={friend.avatar} alt={friend.name} className="w-12 h-12 rounded-2xl object-cover shadow-sm" />
                      ) : (
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-2xl shadow-sm">
                          {['🦁', '🦊', '🐻', '🐯', '🐼', '👤'][idx % 6]}
                        </div>
                      )}
                      <span className={`font-black text-slate-800 ${friend.id === user.id ? 'text-blue-600' : ''}`}>
                        {friend.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 bg-white/50 group-hover:bg-white transition-colors border-y border-transparent">
                    <span className="font-black text-orange-600 text-lg">🔥 {friend.streak}</span>
                  </td>
                  <td className="py-4 bg-white/50 last:rounded-l-[1.5rem] group-hover:bg-white transition-colors border-y border-l border-transparent text-center">
                    <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase ${friend.streak > 10 ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
                      {friend.streak > 10 ? 'مشتعل' : 'مستقر'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="glass p-8 rounded-[2.5rem] apple-shadow">
        <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
          <span className="w-2 h-8 bg-emerald-500 rounded-full"></span> نشاط اليوم
        </h3>
        <div className="flex flex-wrap gap-6 justify-center sm:justify-start">
          {leaderboard.map((friend, idx) => (
            <div key={friend.id} className="flex flex-col items-center group cursor-pointer">
               <div className={`w-16 h-16 rounded-[1.5rem] border-4 flex items-center justify-center text-3xl bg-white transition-all shadow-sm ${idx % 2 === 0 ? 'border-emerald-500 scale-105' : 'border-slate-100 opacity-60 overflow-hidden'}`}>
                {friend.avatar ? (
                  <img src={friend.avatar} alt={friend.name} className="w-full h-full object-cover" />
                ) : (
                  ['🦁', '🦊', '🐻', '🐯', '🐼', '👤'][idx % 6]
                )}
               </div>
               <span className="text-xs mt-3 font-black text-slate-800">{friend.name.split(' ')[0]}</span>
               <div className={`mt-1 text-[10px] font-bold ${idx % 2 === 0 ? 'text-emerald-500' : 'text-slate-300'}`}>
                 {idx % 2 === 0 ? 'تم الإنجاز' : 'جاري العمل..'}
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Community;
