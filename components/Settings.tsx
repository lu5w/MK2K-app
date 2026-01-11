
import React, { useState, useRef } from 'react';
import { HabitDefinition, User } from '../types';
import { storage } from '../services/storageService';

interface SettingsProps {
  habits: HabitDefinition[];
  onUpdateHabits: (newHabits: HabitDefinition[]) => void;
  user: User;
  onUpdateUser: (user: User) => void;
}

const Settings: React.FC<SettingsProps> = ({ habits, onUpdateHabits, user, onUpdateUser }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [form, setForm] = useState({ label: '', icon: '✨', description: '' });
  const [tempName, setTempName] = useState(user.name);
  const [isEditingName, setIsEditingName] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAdd = () => {
    if (!form.label) return;
    onUpdateHabits([...habits, { key: `custom_${Date.now()}`, ...form, isCustom: true }]);
    setIsAdding(false);
    resetForm();
  };

  const handleUpdate = () => {
    if (!editingKey) return;
    onUpdateHabits(habits.map(h => h.key === editingKey ? { ...h, ...form } : h));
    setEditingKey(null);
    resetForm();
  };

  const resetForm = () => setForm({ label: '', icon: '✨', description: '' });

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        const updatedUser = { ...user, avatar: base64String };
        onUpdateUser(updatedUser);
        storage.saveUser(updatedUser);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveName = () => {
    if (tempName.trim() && tempName !== user.name) {
      const updatedUser = { ...user, name: tempName };
      onUpdateUser(updatedUser);
      storage.saveUser(updatedUser);
    }
    setIsEditingName(false);
  };

  const EMOJIS = ['💪', '🚭', '💧', '🌙', '📚', '🧠', '🏃', '🧘', '💻', '💸', '🎨', '✨'];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Profile Section */}
      <div className="glass p-8 rounded-[2.5rem] apple-shadow relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
        <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
          <span className="w-2 h-8 bg-blue-500 rounded-full"></span> حسابي الشخصي
        </h3>
        
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Avatar Container */}
          <div className="relative group">
            <div className="w-32 h-32 rounded-[2.5rem] overflow-hidden bg-slate-100 border-4 border-white apple-shadow group-hover:scale-105 transition-transform duration-500">
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-slate-300">
                  {user.name.charAt(0)}
                </div>
              )}
            </div>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="absolute -bottom-2 -right-2 w-12 h-12 bg-white rounded-2xl apple-shadow flex items-center justify-center text-blue-600 hover:scale-110 active:scale-95 transition-all border border-slate-100"
              title="تغيير الصورة"
            >
              📷
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleAvatarChange}
            />
          </div>

          {/* User Info & Editing */}
          <div className="flex-1 text-center md:text-right w-full">
            <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-4">
              <div className="w-full">
                {isEditingName ? (
                  <div className="flex flex-col sm:flex-row gap-2 w-full">
                    <input 
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      className="flex-1 h-12 px-6 rounded-xl bg-white border border-blue-200 focus:border-blue-500 outline-none font-bold text-lg text-center md:text-right"
                      autoFocus
                    />
                    <div className="flex gap-2 justify-center">
                      <button 
                        onClick={handleSaveName}
                        className="px-6 h-12 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
                      >
                        حفظ
                      </button>
                      <button 
                        onClick={() => { setIsEditingName(false); setTempName(user.name); }}
                        className="px-6 h-12 bg-slate-100 text-slate-500 rounded-xl font-bold hover:bg-slate-200 transition-colors"
                      >
                        إلغاء
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center md:justify-start gap-3 group/name">
                    <h4 className="text-3xl font-black text-slate-900">{user.name}</h4>
                    <button 
                      onClick={() => setIsEditingName(true)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-50 text-slate-400 opacity-0 group-hover/name:opacity-100 transition-opacity hover:text-blue-500"
                    >
                      ✏️
                    </button>
                  </div>
                )}
                <p className="text-slate-400 font-bold mt-1 text-lg">{user.email}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 justify-center md:justify-start mt-6">
              <div className="px-5 py-2.5 bg-blue-50/50 border border-blue-100 text-blue-600 rounded-2xl flex items-center gap-2">
                <span className="text-lg">🗓️</span>
                <span className="text-sm font-black">منذ {new Date(user.joinedAt).toLocaleDateString('ar-SA')}</span>
              </div>
              <div className="px-5 py-2.5 bg-orange-50/50 border border-orange-100 text-orange-600 rounded-2xl flex items-center gap-2">
                <span className="text-lg">🔥</span>
                <span className="text-sm font-black">السلسلة: {user.streak} يوم</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Habits Customization Section */}
      <div className="glass p-8 rounded-[2.5rem] apple-shadow">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h3 className="text-2xl font-black text-slate-900 leading-tight">عاداتك الشخصية</h3>
            <p className="text-xs font-bold text-slate-400 mt-1">قم بتخصيص قائمة أهدافك اليومية</p>
          </div>
          <button 
            onClick={() => setIsAdding(true)}
            className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl shadow-xl shadow-blue-500/20 hover:scale-110 active:scale-90 transition-all"
          >
            +
          </button>
        </div>

        {(isAdding || editingKey) && (
          <div className="bg-slate-50 p-8 rounded-[2rem] border-2 border-blue-100 mb-10 animate-in slide-in-from-top-4 duration-500">
            <h4 className="text-lg font-black text-slate-900 mb-6">{editingKey ? 'تحديث العادة' : 'إضافة عادة جديدة'}</h4>
            <div className="grid gap-6">
              <div>
                <input 
                  type="text" 
                  value={form.label}
                  onChange={e => setForm({...form, label: e.target.value})}
                  className="w-full h-14 px-6 rounded-2xl bg-white border border-slate-100 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none font-bold"
                  placeholder="اسم العادة"
                />
              </div>
              <div>
                <input 
                  type="text" 
                  value={form.description}
                  onChange={e => setForm({...form, description: e.target.value})}
                  className="w-full h-14 px-6 rounded-2xl bg-white border border-slate-100 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none font-bold"
                  placeholder="وصف بسيط للمهمة"
                />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-slate-400 mb-3 mr-2 tracking-widest">اختر أيقونة</p>
                <div className="flex flex-wrap gap-2">
                  {EMOJIS.map(e => (
                    <button 
                      key={e}
                      onClick={() => setForm({...form, icon: e})}
                      className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all ${form.icon === e ? 'bg-blue-600 text-white shadow-lg' : 'bg-white hover:bg-slate-100'}`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button 
                  onClick={editingKey ? handleUpdate : handleAdd}
                  className="flex-1 bg-slate-900 text-white h-14 rounded-2xl font-black hover:bg-black transition-all"
                >
                  {editingKey ? 'تحديث' : 'إضافة للقائمة'}
                </button>
                <button 
                  onClick={() => { setIsAdding(false); setEditingKey(null); resetForm(); }}
                  className="px-8 h-14 bg-slate-200 text-slate-600 rounded-2xl font-black hover:bg-slate-300 transition-all"
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid gap-3">
          {habits.map(habit => (
            <div key={habit.key} className="flex items-center justify-between p-5 bg-white/50 rounded-[1.75rem] border border-transparent hover:border-slate-100 hover:bg-white transition-all group">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-blue-50 transition-colors">
                  {habit.icon}
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-lg">{habit.label}</h4>
                  <p className="text-xs font-medium text-slate-400">{habit.description}</p>
                </div>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => {setEditingKey(habit.key); setForm(habit);}} className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-all">✏️</button>
                <button onClick={() => onUpdateHabits(habits.filter(h => h.key !== habit.key))} className="w-10 h-10 flex items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition-all">🗑️</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Settings;
