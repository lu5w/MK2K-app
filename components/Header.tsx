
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
    <header className="glass sticky top-0 z-50 px-4 md:px-0">
      <div className="max-w-4xl mx-auto h-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-gradient-to-br from-slate-800 to-black text-white w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl shadow-lg shadow-black/10">
            MK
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
