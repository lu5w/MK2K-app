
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
          {/* Centered Premium Logo */}
          <div className="relative bg-[#9B1C1C] text-white w-28 h-28 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-red-900/30 mx-auto mb-6 transition-all hover:rotate-2 hover:scale-105">
            <svg viewBox="0 0 100 100" className="w-20 h-20 drop-shadow-2xl">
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
          <h1 className="text-4xl font-black text-slate-900 mb-1 tracking-tight">MK2K</h1>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.3em] ml-1">Discipline Engine</p>
        </div>

        <div className="glass p-10 rounded-[3rem] apple-shadow border border-white/40">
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
                  className="w-full h-14 px-6 rounded-2xl bg-white border border-slate-100 focus:border-slate-400 outline-none font-bold text-center transition-all shadow-sm"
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
                  className="w-full h-14 px-6 rounded-2xl bg-white border border-slate-100 focus:border-slate-400 outline-none font-bold text-center transition-all shadow-sm"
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
                  className="w-full h-14 px-6 rounded-2xl bg-white border border-slate-100 focus:border-slate-400 outline-none font-bold text-center transition-all shadow-sm"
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
                  className="w-full h-14 px-6 rounded-2xl bg-white border border-slate-100 focus:border-slate-400 outline-none font-bold text-center transition-all shadow-sm"
                  placeholder="كلمة المرور الجديدة"
                  required
                  autoFocus
                />
              </div>
            )}

            {error && <p className="text-red-500 text-xs font-bold text-center bg-red-50 py-3 rounded-xl border border-red-100 animate-shake">{error}</p>}
            {success && <p className="text-emerald-600 text-xs font-bold text-center bg-emerald-50 py-3 rounded-xl border border-emerald-100">{success}</p>}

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
                  className="text-slate-400 text-xs font-black hover:text-slate-900 transition-colors uppercase tracking-[0.2em]"
                >
                  نسيت كلمة المرور؟
                </button>
                <div className="h-px bg-slate-100 w-1/3 mx-auto"></div>
                <button 
                  onClick={() => { setMode('signup'); setError(''); setSuccess(''); }}
                  className="text-slate-900 text-sm font-black transition-colors hover:text-blue-600"
                >
                  ليس لديك حساب؟ اشترك مجاناً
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
