
import React from 'react';
import { AppTab, User } from '../types';

interface HeaderProps {
  user: User;
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, activeTab, setActiveTab, onLogout }) => {
  return (
    <header className="glass sticky top-0 z-50 px-4 md:px-0 border-b border-white/20">
      <div className="max-w-4xl mx-auto h-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Enhanced Logo Container */}
          <div className="relative w-12 h-12 rounded-2xl overflow-hidden shadow-lg shadow-red-900/20 bg-[#9B1C1C] flex items-center justify-center border border-white/10 transition-transform hover:scale-105 active:scale-95 cursor-pointer">
            <svg viewBox="0 0 100 100" className="w-10 h-10 drop-shadow-sm">
              {/* Hair/Head Silhouette */}
              <path d="M30,65 L28,55 L35,50 L42,42 L50,40 L58,42 L65,50 L72,55 L70,65 Q50,75 30,65 Z" fill="#000" />
              <circle cx="50" cy="62" r="18" fill="#F5CBA7" />
              {/* Spiky Hair Bits */}
              <path d="M32,58 L25,65 L35,62 M68,58 L75,65 L65,62 M50,42 L45,35 L55,35 Z" fill="#000" />
              {/* The Hat */}
              <path d="M15,62 Q50,45 85,62 L85,66 Q50,49 15,66 Z" fill="#E5C07B" />
              <path d="M35,50 Q50,25 65,50" fill="#E5C07B" stroke="#E5C07B" strokeWidth="1" />
              <path d="M35,52 Q50,45 65,52" fill="none" stroke="#9B1C1C" strokeWidth="4" />
            </svg>
          </div>
          <div>
            <h1 className="font-extrabold text-xl tracking-tight text-slate-900 leading-none">MK2K</h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">Discipline Engine</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center bg-slate-200/50 p-1.5 rounded-2xl gap-1">
          {[
            { id: AppTab.TRACKER, label: 'تتبع' },
            { id: AppTab.DASHBOARD, label: 'إحصائيات' },
            { id: AppTab.SETTINGS, label: 'الملف الشخصي' },
            { id: AppTab.COMMUNITY, label: 'مجتمع' }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${
                activeTab === tab.id 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-sm font-bold text-slate-900">{user.name}</span>
            <span className="text-[10px] font-black text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full uppercase">
              🔥 {user.streak} يوم
            </span>
          </div>
          <div className="relative group">
            {user.avatar ? (
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-10 h-10 rounded-xl object-cover border-2 border-white apple-shadow cursor-pointer hover:scale-110 transition-transform"
                onClick={() => setActiveTab(AppTab.SETTINGS)}
              />
            ) : (
              <div 
                className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 font-bold cursor-pointer hover:bg-slate-200 transition-colors"
                onClick={() => setActiveTab(AppTab.SETTINGS)}
              >
                {user.name.charAt(0)}
              </div>
            )}
          </div>
          <button 
            onClick={onLogout}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-red-50 hover:text-red-500 transition-all text-slate-400"
            title="تسجيل الخروج"
          >
            <span className="text-xl">⎋</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
