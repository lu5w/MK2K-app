
import React, { useState } from 'react';
import { User } from '../types';
import { storage } from '../services/storageService';

interface AuthProps {
  onLogin: (user: User) => void;
}

type AuthMode = 'login' | 'signup' | 'forgot' | 'reset';

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [mode, setMode] = useState<AuthMode>('login');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (mode === 'login') {
      const user = storage.findUserByEmail(email);
      if (user) {
        if (user.password && user.password !== password) {
          setError('كلمة المرور غير صحيحة.');
          return;
        }
        onLogin(user);
      } else {
        setError('عذراً، هذا الحساب غير موجود.');
      }
    } else if (mode === 'signup') {
      const existing = storage.findUserByEmail(email);
      if (existing) {
        setError('هذا البريد الإلكتروني مسجل مسبقاً.');
      } else {
        const newUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          name,
          email,
          password,
          joinedAt: new Date().toISOString(),
          streak: 0,
          totalDays: 0
        };
        storage.saveUser(newUser);
        onLogin(newUser);
      }
    } else if (mode === 'forgot') {
      const user = storage.findUserByEmail(email);
      if (user) {
        setMode('reset');
        setSuccess('تم التحقق من البريد. يرجى تعيين كلمة المرور الجديدة.');
      } else {
        setError('البريد الإلكتروني غير مسجل في النظام.');
      }
    } else if (mode === 'reset') {
      const user = storage.findUserByEmail(email);
      if (user && newPassword.length >= 6) {
        const updatedUser = { ...user, password: newPassword };
        storage.saveUser(updatedUser);
        setSuccess('تم تغيير كلمة المرور بنجاح! يمكنك الآن تسجيل الدخول.');
        setMode('login');
        setPassword('');
      } else {
        setError('يجب أن تكون كلمة المرور 6 أحرف على الأقل.');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="max-w-md w-full animate-in fade-in zoom-in-95 duration-700">
        <div className="text-center mb-10">
          <div className="bg-gradient-to-br from-slate-800 to-black text-white w-20 h-20 rounded-[1.75rem] flex items-center justify-center font-black text-4xl shadow-2xl shadow-black/30 mx-auto mb-6">
            MK
          </div>
          <h1 className="text-3xl font-black text-slate-900 mb-1">MK2K</h1>
          <p className="text-slate-500 font-bold text-sm uppercase tracking-widest">Discipline Engine</p>
        </div>

        <div className="glass p-10 rounded-[2.5rem] apple-shadow">
          <h2 className="text-2xl font-black text-slate-800 mb-8 text-center">
            {mode === 'login' && 'تسجيل الدخول'}
            {mode === 'signup' && 'إنشاء حساب جديد'}
            {mode === 'forgot' && 'استعادة الحساب'}
            {mode === 'reset' && 'تعيين كلمة مرور جديدة'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === 'signup' && (
              <div className="space-y-1">
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-14 px-6 rounded-2xl bg-white border border-slate-100 focus:border-slate-400 outline-none font-bold text-center transition-all"
                  placeholder="الاسم الكامل"
                  required
                />
              </div>
            )}
            
            {(mode === 'login' || mode === 'signup' || mode === 'forgot') && (
              <div className="space-y-1">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-14 px-6 rounded-2xl bg-white border border-slate-100 focus:border-slate-400 outline-none font-bold text-center transition-all"
                  placeholder="البريد الإلكتروني"
                  required
                  disabled={mode === 'forgot' && success.includes('التحقق')}
                />
              </div>
            )}

            {(mode === 'login' || mode === 'signup') && (
              <div className="space-y-1">
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-14 px-6 rounded-2xl bg-white border border-slate-100 focus:border-slate-400 outline-none font-bold text-center transition-all"
                  placeholder="كلمة المرور"
                  required
                />
              </div>
            )}

            {mode === 'reset' && (
              <div className="space-y-1">
                <input 
                  type="password" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full h-14 px-6 rounded-2xl bg-white border border-slate-100 focus:border-slate-400 outline-none font-bold text-center transition-all"
                  placeholder="كلمة المرور الجديدة"
                  required
                  autoFocus
                />
              </div>
            )}

            {error && <p className="text-red-500 text-xs font-bold text-center bg-red-50 py-2 rounded-xl border border-red-100">{error}</p>}
            {success && <p className="text-emerald-600 text-xs font-bold text-center bg-emerald-50 py-2 rounded-xl border border-emerald-100">{success}</p>}

            <button 
              type="submit"
              className="w-full bg-slate-900 text-white h-14 rounded-2xl font-black text-lg hover:bg-black transition-all shadow-xl shadow-slate-900/10 active:scale-95"
            >
              {mode === 'login' && 'دخول'}
              {mode === 'signup' && 'ابدأ الآن'}
              {mode === 'forgot' && 'تحقق'}
              {mode === 'reset' && 'حفظ'}
            </button>
          </form>

          <div className="mt-8 flex flex-col gap-4 text-center">
            {mode === 'login' && (
              <>
                <button 
                  onClick={() => { setMode('forgot'); setError(''); setSuccess(''); }}
                  className="text-slate-400 text-xs font-black hover:text-slate-900 transition-colors uppercase tracking-widest"
                >
                  نسيت كلمة المرور؟
                </button>
                <div className="h-px bg-slate-100 w-1/2 mx-auto"></div>
                <button 
                  onClick={() => { setMode('signup'); setError(''); setSuccess(''); }}
                  className="text-slate-900 text-sm font-black transition-colors"
                >
                  إنشاء حساب جديد
                </button>
              </>
            )}

            {(mode === 'signup' || mode === 'forgot' || mode === 'reset') && (
              <button 
                onClick={() => { setMode('login'); setError(''); setSuccess(''); }}
                className="text-slate-400 text-sm font-black hover:text-slate-900 transition-colors"
              >
                عودة لتسجيل الدخول
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
