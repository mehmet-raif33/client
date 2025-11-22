'use client';

import { useState, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { Eye, EyeOff, Loader2, Check, User, Mail, Lock, CheckCircle2, AlertCircle } from 'lucide-react';

import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { cn } from '@/lib/utils';
import ServerStatus from '@/components/ServerStatus';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [usernameError, setUsernameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isUserFocused, setIsUserFocused] = useState(false);
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const { register, loginWithGoogle } = useAuth();
  const [loading, setLoading] = useState(false);

  const validateUsername = useCallback((value: string): boolean => {
    if (!value) {
      setUsernameError('Kullanıcı adı gerekli');
      return false;
    }
    if (value.length < 3) {
      setUsernameError('En az 3 karakter olmalı');
      return false;
    }
    if (!/^[a-zA-Z0-9_]+$/.test(value)) {
      setUsernameError('Sadece harf, sayı ve alt çizgi kullanın');
      return false;
    }
    setUsernameError('');
    return true;
  }, []);

  const validateEmail = useCallback((value: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) {
      setEmailError('Email gerekli');
      return false;
    }
    if (!emailRegex.test(value)) {
      setEmailError('Geçerli bir email girin');
      return false;
    }
    setEmailError('');
    return true;
  }, []);

  const validatePassword = useCallback((value: string): boolean => {
    if (!value) {
      setPasswordError('Şifre gerekli');
      return false;
    }
    if (value.length < 8) {
      setPasswordError('Şifre en az 8 karakter olmalı');
      return false;
    }
    setPasswordError('');
    return true;
  }, []);

  const getPasswordStrength = useCallback((value: string) => {
    if (!value) return { strength: 0, label: '', color: '', bgColor: '' };
    let strength = 0;
    if (value.length >= 8) strength++;
    if (/[a-z]/.test(value)) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/[0-9]/.test(value)) strength++;
    if (/[^a-zA-Z0-9]/.test(value)) strength++;

    if (strength <= 2) return { strength, label: 'Zayıf', color: 'text-red-400', bgColor: 'bg-red-500' };
    if (strength <= 3) return { strength, label: 'Orta', color: 'text-yellow-400', bgColor: 'bg-yellow-500' };
    if (strength <= 4) return { strength, label: 'İyi', color: 'text-teal-400', bgColor: 'bg-teal-500' };
    return { strength, label: 'Güçlü', color: 'text-green-400', bgColor: 'bg-green-500' };
  }, []);

  const passwordStrength = useMemo(() => getPasswordStrength(password), [password, getPasswordStrength]);

  const handleUsernameChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(e.target.value);
    if (usernameError) validateUsername(e.target.value);
  }, [usernameError, validateUsername]);

  const handleEmailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (emailError) validateEmail(e.target.value);
  }, [emailError, validateEmail]);

  const handlePasswordChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (passwordError) validatePassword(e.target.value);
  }, [passwordError, validatePassword]);

  const handleUsernameFocus = useCallback(() => {
    setIsUserFocused(true);
    setUsernameError('');
  }, []);

  const handleUsernameBlur = useCallback(() => {
    setIsUserFocused(false);
    validateUsername(username);
  }, [username, validateUsername]);

  const handleEmailFocus = useCallback(() => {
    setIsEmailFocused(true);
    setEmailError('');
  }, []);

  const handleEmailBlur = useCallback(() => {
    setIsEmailFocused(false);
    validateEmail(email);
  }, [email, validateEmail]);

  const handlePasswordFocus = useCallback(() => {
    setIsPasswordFocused(true);
    setPasswordError('');
  }, []);

  const handlePasswordBlur = useCallback(() => {
    setIsPasswordFocused(false);
    validatePassword(password);
  }, [password, validatePassword]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setUsernameError('');
    setEmailError('');
    setPasswordError('');

    const isUsernameValid = validateUsername(username);
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);

    if (!isUsernameValid || !isEmailValid || !isPasswordValid) return;

    setLoading(true);
    try {
      await register(username, email, password);
      // Success - AuthContext will handle redirect
    } catch (error: any) {
      // Handle specific errors from server
      const errorMessage = error.message || 'Kayıt başarısız';
      
      // Debug: Log the actual error message
      console.log('🔍 Register Error:', errorMessage);
      console.log('📝 Username:', username, '| Length:', username.length);
      console.log('📧 Email:', email);
      
      // Username errors - be more specific
      if (errorMessage.includes('Username already taken')) {
        setUsernameError('Bu kullanıcı adı zaten kullanılıyor');
      } else if (errorMessage.includes('Username must be at least')) {
        setUsernameError('Kullanıcı adı en az 3 karakter olmalı');
      } else if (errorMessage.includes('Username can only contain')) {
        setUsernameError('Sadece harf, sayı ve alt çizgi kullanın');
      }
      
      // Email errors
      else if (errorMessage.includes('Email already registered')) {
        setEmailError('Bu email zaten kayıtlı');
      }
      
      // Password errors
      else if (errorMessage.includes('Password must be')) {
        setPasswordError('Şifre en az 8 karakter olmalı');
      }
      
      // General errors are already shown via toast in authSlice
    } finally {
      setLoading(false);
    }
  };

  const heroHighlights = [
    {
      title: 'Topluluklara bağlan',
      description: 'İndie maker’lardan tasarımcılara kadar yüzlerce mikro topluluk seni bekliyor.',
    },
    {
      title: 'Esnek profil',
      description: 'Kendini tanıtman için modüler biyografi, rozet ve vitrin alanları.',
    },
    {
      title: 'Gerçek zamanlı paylaş',
      description: 'Akış, mesajlar ve deneysel özellikler tek dashboard’da birleşiyor.',
    },
  ];

  const creationStats = [
    { label: 'Bekleyen davet', value: '48' },
    { label: 'Canlı space', value: '12' },
    { label: 'Beta özelliği', value: '6' },
  ];

  return (
    <>
      <ServerStatus />
      <div className="relative isolate min-h-screen overflow-hidden bg-[#050312] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.18),_transparent_55%)]" />
        <div className="absolute left-[-12%] top-[-10%] h-[460px] w-[460px] rounded-full bg-violet-600/20 blur-[150px]" />
        <div className="absolute right-[-5%] bottom-[-8%] h-[520px] w-[520px] rounded-full bg-blue-500/15 blur-[170px]" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(255,255,255,0.04)_0%,transparent_25%,transparent_75%,rgba(255,255,255,0.04)_100%)] opacity-50" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.1fr_0.95fr]">
          <section className="hidden lg:flex flex-col gap-6 rounded-[32px] border border-white/10 bg-white/[0.02] p-8 shadow-[0_30px_120px_rgba(5,3,18,0.8)] backdrop-blur-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-indigo-200">
              Nexus
              <span className="text-white/70">beta erişimi</span>
            </div>
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.4em] text-indigo-200">Yeni hesap</p>
              <h1 className="text-4xl font-black leading-tight text-white sm:text-[2.9rem]">
                Üretici <span className="gradient-text">kimliğini</span> dakikalar içinde oluştur.
              </h1>
              <p className="text-base text-slate-300">
                Tasarladığımız aurora dilinin tamamı giriş ekranı, akış ve profillerde aynı tutarlılığı yakalar.
                Kayıt esnasında bile “çıkar çıkmaz kullan” hissi veriyor.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {creationStats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs uppercase tracking-wide text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              {heroHighlights.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="rounded-full bg-violet-500/20 p-1.5 text-indigo-200">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-xs text-slate-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <div className="rounded-[32px] border border-white/10 bg-black/45 p-6 shadow-[0_35px_120px_rgba(0,0,0,0.55)] backdrop-blur-3xl sm:p-8">
              <div className="mb-8 space-y-3 text-center">
                <p className="text-xs uppercase tracking-[0.4em] text-indigo-200">Yeni nesil profil</p>
                <h2 className="text-3xl font-bold">Hesabını oluştur</h2>
                <p className="text-sm text-slate-400">
                  Tek form ile kullanıcı adını al, profilini başlat ve ilk topluluğunu seç.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-200">Kullanıcı adı</label>
                  <div className="relative">
                    <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                      <User className={cn('h-5 w-5 transition-colors', isUserFocused ? 'text-indigo-300' : 'text-slate-500')} />
                    </div>
                    <input
                      type="text"
                      value={username}
                      onChange={handleUsernameChange}
                      onBlur={handleUsernameBlur}
                      onFocus={handleUsernameFocus}
                      className={cn(
                        'w-full rounded-2xl border bg-white/[0.03] pl-12 pr-4 py-3.5 text-sm text-white placeholder:text-slate-500 transition-all focus:outline-none',
                        usernameError
                          ? 'border-red-500/40 focus:border-red-400 focus:ring-2 focus:ring-red-500/30'
                          : 'border-white/10 hover:border-white/20 focus:border-indigo-300/70 focus:ring-2 focus:ring-indigo-300/30'
                      )}
                      placeholder="makerlabs"
                    />
                    <AnimatePresence>
                      {username && !usernameError && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0 }}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-200"
                        >
                          <CheckCircle2 className="h-5 w-5" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <AnimatePresence>
                    {usernameError && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-1.5 text-sm text-red-400"
                      >
                        <AlertCircle className="h-4 w-4" />
                        {usernameError}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-200">Email adresi</label>
                  <div className="relative">
                    <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                      <Mail className={cn('h-5 w-5 transition-colors', isEmailFocused ? 'text-indigo-300' : 'text-slate-500')} />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={handleEmailChange}
                      onBlur={handleEmailBlur}
                      onFocus={handleEmailFocus}
                      className={cn(
                        'w-full rounded-2xl border bg-white/[0.03] pl-12 pr-4 py-3.5 text-sm text-white placeholder:text-slate-500 transition-all focus:outline-none',
                        emailError
                          ? 'border-red-500/40 focus:border-red-400 focus:ring-2 focus:ring-red-500/30'
                          : 'border-white/10 hover:border-white/20 focus:border-indigo-300/70 focus:ring-2 focus:ring-indigo-300/30'
                      )}
                      placeholder="name@company.com"
                    />
                    <AnimatePresence>
                      {email && !emailError && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0 }}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-200"
                        >
                          <CheckCircle2 className="h-5 w-5" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <AnimatePresence>
                    {emailError && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-1.5 text-sm text-red-400"
                      >
                        <AlertCircle className="h-4 w-4" />
                        {emailError}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-200">Şifre</label>
                  <div className="relative">
                    <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                      <Lock className={cn('h-5 w-5 transition-colors', isPasswordFocused ? 'text-indigo-300' : 'text-slate-500')} />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={handlePasswordChange}
                      onBlur={handlePasswordBlur}
                      onFocus={handlePasswordFocus}
                      className={cn(
                        'w-full rounded-2xl border bg-white/[0.03] pl-12 pr-12 py-3.5 text-sm text-white placeholder:text-slate-500 transition-all focus:outline-none',
                        passwordError
                          ? 'border-red-500/40 focus:border-red-400 focus:ring-2 focus:ring-red-500/30'
                          : 'border-white/10 hover:border-white/20 focus:border-indigo-300/70 focus:ring-2 focus:ring-indigo-300/30'
                      )}
                      placeholder="Güçlü bir şifre oluştur"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  {password && (
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className={cn('font-semibold', passwordStrength.color)}>{passwordStrength.label}</span>
                        <span className="text-slate-500">{password.length} / 8+</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(passwordStrength.strength / 5) * 100}%` }}
                          className={cn('h-full rounded-full transition-all duration-500', passwordStrength.bgColor)}
                        />
                      </div>
                    </div>
                  )}
                  <AnimatePresence>
                    {passwordError && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-1.5 text-sm text-red-400"
                      >
                        <AlertCircle className="h-4 w-4" />
                        {passwordError}
                      </motion.p>
                    )}
                  </AnimatePresence>
                  {!passwordError && password && (
                    <p className="text-xs text-slate-500">En az bir büyük harf, sayı ve özel karakter önerilir.</p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.015 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:shadow-indigo-500/40 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Hesap oluşturuluyor...</span>
                    </>
                  ) : (
                    <>
                      <span>Hesabımı oluştur</span>
                      <Check size={18} />
                    </>
                  )}
                </motion.button>
              </form>

              <div className="my-8 flex items-center gap-4 text-xs text-slate-500">
                <div className="h-px flex-1 bg-white/10" />
                veya
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={loginWithGoogle}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.02] py-3 text-sm font-medium text-white transition hover:border-white/30"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Google
                </button>
                <button className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.02] py-3 text-sm font-medium text-white transition hover:border-white/30">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </button>
              </div>

              <p className="mt-6 text-center text-xs text-slate-500">
                Kaydolarak{' '}
                <span className="text-white">Kullanım Şartlarını</span> ve{' '}
                <span className="text-white">Gizlilik Politikasını</span> kabul etmiş olursun.
              </p>

              <p className="mt-6 text-center text-sm text-slate-400">
                Zaten hesabın var mı?{' '}
                <Link href="/login" className="font-semibold text-white hover:text-indigo-200">
                  Giriş yap
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
    </>
  );
}
