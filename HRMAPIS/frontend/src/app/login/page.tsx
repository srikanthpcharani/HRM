'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
  signOut
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { 
  LogIn, 
  UserPlus, 
  Lock, 
  Mail, 
  Chrome, 
  ArrowRight, 
  Phone, 
  Smartphone,
  CheckCircle2,
  AlertCircle 
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [error, setError] = useState('');
  const [signupSuccess, setSignupSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const getErrorMessage = (err: any) => {
    const code = err.code;
    switch (code) {
      case 'auth/invalid-credential':
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        return 'Invalid credentials. Please check your email and password.';
      case 'auth/email-already-in-use':
        return 'This email is already registered. Please login instead.';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/user-disabled':
        return 'This account has been disabled.';
      case 'auth/too-many-requests':
        return 'Too many attempts. Please try again later.';
      default:
        return 'An unexpected error occurred. Please try again.';
    }
  };

  useEffect(() => {
    return () => {
      // Cleanup recaptcha on unmount
      if ((window as any).recaptchaVerifier) {
        (window as any).recaptchaVerifier.clear();
      }
    };
  }, []);

  const setupRecaptcha = (containerId: string) => {
    if (!(window as any).recaptchaVerifier) {
      (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
        'size': 'invisible',
        'callback': () => {
          console.log('Recaptcha resolved');
        }
      });
    }
  };

  const handleSendOTP = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      setupRecaptcha('recaptcha-container');
      const verifier = (window as any).recaptchaVerifier;
      const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+91${phoneNumber}`; // Default to India if no code
      const result = await signInWithPhoneNumber(auth, formattedPhone, verifier);
      setConfirmationResult(result);
      setShowOTP(true);
    } catch (err: any) {
      setError(getErrorMessage(err));
      if ((window as any).recaptchaVerifier) {
        (window as any).recaptchaVerifier.clear();
        (window as any).recaptchaVerifier = null;
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      if (!confirmationResult) throw new Error('No confirmation result found');
      await confirmationResult.confirm(otp);
      router.push('/dashboard');
    } catch (err: any) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleAuth = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        router.push('/dashboard');
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        await signOut(auth);
        setSignupSuccess(true);
      }
    } catch (err: any) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      router.push('/dashboard');
    } catch (err: any) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-start overflow-hidden font-sans selection:bg-blue-500/30 selection:text-white">
      <div id="recaptcha-container"></div>
      
      {/* OVERALL ANIMATED BRAND BACKGROUND */}
      <div className="fixed inset-0 bg-[#000512] z-0 overflow-hidden">
        {/* Centered Massive Animated Logo */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            animate={{ 
              scale: [1, 1.15, 1],
              rotate: [0, 10, -10, 0],
              opacity: [0.15, 0.25, 0.15]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            {/* Massive Glowing Aura */}
            <div className="absolute inset-0 bg-blue-600/60 blur-[200px] rounded-full scale-[2.5] animate-pulse" />
            <img 
              src="/logo.png" 
              alt="" 
              className="w-[1400px] h-[1400px] object-contain opacity-80 drop-shadow-[0_0_100px_rgba(37,99,235,0.8)]" 
            />
            {/* Inner Brand Text */}
            <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[25vw] font-black text-white/10 tracking-tighter select-none whitespace-nowrap drop-shadow-2xl">
              NEXI5
            </h2>
          </motion.div>
        </div>

        {/* Global Particles / Small Floating Logos */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * 100 + "%", 
                y: Math.random() * 100 + "%",
                scale: Math.random() * 0.5 + 0.2,
                opacity: 0.1
              }}
              animate={{ 
                y: ["-10%", "110%"],
                rotate: 360,
                opacity: [0, 0.2, 0]
              }}
              transition={{ 
                duration: 15 + Math.random() * 20, 
                repeat: Infinity, 
                ease: "linear",
                delay: Math.random() * 10
              }}
              className="absolute"
            >
              <img src="/logo.png" alt="" className="w-16 h-16 object-contain brightness-0 invert" />
            </motion.div>
          ))}
        </div>

        {/* Vibrant Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000512] via-transparent to-transparent opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#000512]/60 to-transparent" />
      </div>

      {/* LEFT-SIDE AUTHENTICATION CARD */}
      <div className="relative z-10 w-full lg:w-[650px] min-h-screen flex items-center justify-center p-8 lg:pl-32">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[460px] bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[3rem] p-12 shadow-[0_40px_100px_rgba(0,0,0,0.6)] relative overflow-hidden group"
        >
          {/* Card Internal Glow */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/20 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
          
          <div className="relative z-10">
            {/* Logo Header */}
            <div className="mb-14 flex flex-col items-center">
              <motion.div
                animate={{ 
                  scale: [1, 1.15, 1],
                  rotateY: [0, 15, -15, 0],
                  filter: ["drop-shadow(0 0 20px rgba(37,99,235,0.4))", "drop-shadow(0 0 45px rgba(37,99,235,0.8))", "drop-shadow(0 0 20px rgba(37,99,235,0.4))"]
                }}
                transition={{ duration: 5, repeat: Infinity }}
                className="mb-8"
              >
                <img src="/logo.png" alt="Nexi5" className="w-32 h-32 object-contain" />
              </motion.div>
              <h1 className="text-6xl font-black text-white tracking-tighter mb-3">
                NEXI<span className="text-blue-500 italic">5</span>
              </h1>
              <p className="text-blue-400 font-black text-xs uppercase tracking-[0.6em] opacity-60">Global Access Point</p>
            </div>

            <AnimatePresence mode="wait">
              {signupSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6"
                >
                  <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/20">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                  </div>
                  <h2 className="text-2xl font-black text-white mb-4">ACCESS INITIALIZED</h2>
                  <p className="text-slate-400 font-medium mb-8">
                    Your credentials have been successfully synchronized.
                  </p>
                  <button
                    onClick={() => setSignupSuccess(false)}
                    className="w-full py-4 bg-white text-slate-900 hover:bg-blue-500 hover:text-white rounded-2xl font-black text-lg transition-all"
                  >
                    RETURN TO SIGN IN
                  </button>
                </motion.div>
              ) : (
                <div className="space-y-8">
                  {/* Modern Method Switch */}
                  <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
                    <button
                      onClick={() => setAuthMethod('email')}
                      className={cn(
                        "flex-1 flex items-center justify-center gap-3 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all",
                        authMethod === 'email' ? "bg-white/10 text-white shadow-lg" : "text-white/30 hover:text-white/60"
                      )}
                    >
                      <Mail className="w-4 h-4" /> Direct
                    </button>
                    <button
                      onClick={() => setAuthMethod('phone')}
                      className={cn(
                        "flex-1 flex items-center justify-center gap-3 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all",
                        authMethod === 'phone' ? "bg-white/10 text-white shadow-lg" : "text-white/30 hover:text-white/60"
                      )}
                    >
                      <Smartphone className="w-4 h-4" /> Mobile
                    </button>
                  </div>

                  <div className="px-1">
                    {authMethod === 'email' ? (
                      <div className="space-y-6">
                        <div className="flex gap-8 border-b border-white/5 mb-8">
                          <button 
                            onClick={() => setIsLogin(true)}
                            className={cn(
                              "pb-4 text-[10px] font-black uppercase tracking-[0.3em] transition-all relative",
                              isLogin ? "text-blue-500" : "text-white/30"
                            )}
                          >
                            Sign In
                            {isLogin && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />}
                          </button>
                          <button 
                            onClick={() => setIsLogin(false)}
                            className={cn(
                              "pb-4 text-[10px] font-black uppercase tracking-[0.3em] transition-all relative",
                              !isLogin ? "text-blue-500" : "text-white/30"
                            )}
                          >
                            Register
                            {!isLogin && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />}
                          </button>
                        </div>

                        <div className="space-y-5">
                          <div className="group">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-1 mb-2 block">Username / Email</label>
                            <input
                              type="email"
                              placeholder="identity@nexify.com"
                              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white placeholder:text-white/20 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500/50 transition-all font-bold"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                            />
                          </div>
                          <div className="group">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-1 mb-2 block">Secure Passkey</label>
                            <input
                              type="password"
                              placeholder="••••••••"
                              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white placeholder:text-white/20 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500/50 transition-all font-bold"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                            />
                          </div>
                        </div>

                        <button
                          onClick={() => handleAuth()}
                          disabled={loading}
                          className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black text-lg transition-all shadow-2xl shadow-blue-600/20 active:scale-[0.98] disabled:opacity-50 mt-4"
                        >
                          {loading ? "PROCESSING..." : isLogin ? "AUTHORIZE" : "CREATE ACCOUNT"}
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {!showOTP ? (
                          <>
                            <div>
                              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-1 mb-2 block">Phone Identifier</label>
                              <input
                                type="tel"
                                placeholder="+1 000 000 000"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white placeholder:text-white/20 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500/50 transition-all font-bold"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                              />
                            </div>
                            <button
                              onClick={() => handleSendOTP()}
                              disabled={loading}
                              className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black text-lg transition-all shadow-2xl shadow-blue-600/20"
                            >
                              {loading ? "TRANSMITTING..." : "SEND VERIFICATION"}
                            </button>
                          </>
                        ) : (
                          <>
                            <div>
                              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-1 mb-2 block">One-Time Passcode</label>
                              <input
                                type="text"
                                placeholder="000 000"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white text-center tracking-[1em] focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500/50 transition-all font-black text-xl"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                maxLength={6}
                              />
                            </div>
                            <button
                              onClick={() => handleVerifyOTP()}
                              disabled={loading}
                              className="w-full py-5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-black text-lg transition-all"
                            >
                              {loading ? "VALIDATING..." : "CONFIRM ACCESS"}
                            </button>
                          </>
                        )}
                      </div>
                    )}

                    <div className="relative py-10">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-white/5"></div>
                      </div>
                      <div className="relative flex justify-center text-[10px] font-black uppercase tracking-[0.4em] text-white/20">
                        <span className="bg-transparent px-6 backdrop-blur-3xl">External Providers</span>
                      </div>
                    </div>

                    <button
                      onClick={handleGoogleSignIn}
                      className="w-full flex items-center justify-center gap-4 py-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group active:scale-[0.99]"
                    >
                      <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="h-5 w-5" />
                      <span className="text-white/60 font-black text-xs uppercase tracking-widest group-hover:text-white transition-colors">Continue with Google</span>
                    </button>
                  </div>
                </div>
              )}
            </AnimatePresence>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-4 bg-rose-500/10 border-l-4 border-rose-500 flex items-center gap-4 rounded-r-xl"
              >
                <AlertCircle className="h-4 w-4 text-rose-500 shrink-0" />
                <p className="text-[10px] font-black text-rose-400 uppercase tracking-widest">{error}</p>
              </motion.div>
            )}

            <p className="mt-12 text-center text-white/20 text-[10px] font-black uppercase tracking-[0.5em]">
              Nexi5 Global • v2.0.5 • Secure Access Layer
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
