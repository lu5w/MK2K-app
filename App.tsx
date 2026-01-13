
import React, { useState, useEffect, useMemo } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { AppTab, User, DailyLog, HabitKey, HabitDefinition } from './types';
import Header from './components/Header';
import HabitTracker from './components/HabitTracker';
import Dashboard from './components/Dashboard';
import Community from './components/Community';
import Badges from './components/Badges';
import Auth from './components/Auth';
import Settings from './components/Settings';
import { HABITS as DEFAULT_HABITS } from './constants';
import { storage } from './services/storageService';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.TRACKER);
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [habits, setHabits] = useState<HabitDefinition[]>([]);

  // Check for active session on load
  useEffect(() => {
    const sessionEmail = localStorage.getItem('yod_session_email');
    if (sessionEmail) {
      const existingUser = storage.findUserByEmail(sessionEmail);
      if (existingUser) {
        setUser(existingUser);
        loadUserData(existingUser.id);
      }
    }
  }, []);

  const loadUserData = (userId: string) => {
    const userLogs = storage.getLogs(userId);
    const userHabits = storage.getHabits(userId);
    
    setLogs(userLogs);
    setHabits(userHabits.length > 0 ? userHabits : DEFAULT_HABITS);
  };

  const handleLogin = (loggedUser: User) => {
    setUser(loggedUser);
    localStorage.setItem('yod_session_email', loggedUser.email);
    loadUserData(loggedUser.id);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('yod_session_email');
  };

  const handleSaveLog = (date: string, selections: Record<HabitKey, boolean>) => {
    if (!user) return;
    const newLog: DailyLog = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      date,
      habits: selections,
      timestamp: Date.now()
    };
    storage.saveLog(user.id, newLog);
    setLogs(prev => [...prev.filter(l => l.date !== date), newLog]);
  };

  const handleUpdateHabits = (h: HabitDefinition[]) => {
    if (!user) return;
    setHabits(h);
    storage.saveHabits(user.id, h);
  };

  // Logic for dynamic stats
  const stats = useMemo(() => {
    if (logs.length === 0) return { streak: 0, totalDays: 0 };
    const activeLogs = logs.filter(l => Object.values(l.habits).some(v => v));
    const sortedDates = activeLogs.map(l => l.date).sort((a, b) => b.localeCompare(a));
    
    let streak = 0;
    if (sortedDates.length > 0) {
      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      
      if (sortedDates[0] === today || sortedDates[0] === yesterday) {
        streak = 1;
        for (let i = 0; i < sortedDates.length - 1; i++) {
          const curr = new Date(sortedDates[i]);
          const next = new Date(sortedDates[i+1]);
          const diff = (curr.getTime() - next.getTime()) / 86400000;
          if (Math.round(diff) === 1) streak++; else break;
        }
      }
    }
    return { streak, totalDays: activeLogs.length };
  }, [logs]);

  // Update user stats in "database"
  useEffect(() => {
    if (user && (user.streak !== stats.streak || user.totalDays !== stats.totalDays)) {
      const updated = { ...user, ...stats };
      setUser(updated);
      storage.saveUser(updated);
    }
  }, [stats, user]);

  if (!user) return <Auth onLogin={handleLogin} />;

  return (
    <div className="min-h-screen pb-28 md:pb-10">
      <Header user={user} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
      
      <main className="max-w-4xl mx-auto px-6 py-10">
        {activeTab === AppTab.TRACKER && <HabitTracker habits={habits} onSave={handleSaveLog} logs={logs} />}
        {activeTab === AppTab.DASHBOARD && <Dashboard habits={habits} logs={logs} user={user} />}
        {activeTab === AppTab.COMMUNITY && <Community user={user} />}
        {activeTab === AppTab.BADGES && <Badges logs={logs} habits={habits} user={user} />}
        {activeTab === AppTab.SETTINGS && (
          <Settings 
            habits={habits} 
            onUpdateHabits={handleUpdateHabits} 
            user={user} 
            onUpdateUser={setUser} 
          />
        )}
      </main>

      <nav className="md:hidden fixed bottom-6 left-6 right-6 h-20 glass rounded-[2rem] apple-shadow flex items-center justify-around px-2 z-50">
        {[
          { id: AppTab.TRACKER, icon: '✅', label: 'تتبع' },
          { id: AppTab.DASHBOARD, icon: '📊', label: 'نتائج' },
          { id: AppTab.SETTINGS, icon: '⚙️', label: 'عاداتي' },
          { id: AppTab.COMMUNITY, icon: '👥', label: 'مجتمع' },
          { id: AppTab.BADGES, icon: '🏆', label: 'أوسمة' }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center justify-center w-14 h-14 rounded-2xl transition-all ${
              activeTab === tab.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-400'
            }`}
          >
            <span className="text-xl leading-none">{tab.icon}</span>
            <span className="text-[8px] font-black mt-1 uppercase">{tab.label}</span>
          </button>
        ))}
      </nav>

      <SpeedInsights />
    </div>
  );
};

export default App;
