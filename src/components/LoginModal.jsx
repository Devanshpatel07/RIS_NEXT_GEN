import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, User, Lock } from 'lucide-react';
import { ApiService } from '../services/api';
import CTAButton from './CTAButton';
import logoImg from '../assets/risnextgen logo.jpg';

export default function LoginModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('learner@risnextgen.com');
  const [password, setPassword] = useState('password123');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [resetNotice, setResetNotice] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsLoggedIn(false);
        setResetNotice('');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await ApiService.login(email, password);
      setIsLoggedIn(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setIsLoggedIn(false);
    setResetNotice('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Student and Mentor Portal Login"
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1A33]/70 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#D8E8F8] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-[#0B3A8C] via-[#1565C0] to-[#00A8F0] p-6 text-white relative">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close login modal"
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-2xl bg-white p-1 shadow-md shrink-0 flex items-center justify-center">
              <img src={logoImg} alt="RIS NextGen" className="w-full h-full object-contain rounded-xl" />
            </div>
            <div>
              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl leading-tight">
                Student &amp; Mentor Portal
              </h3>
              <p className="text-[11px] text-blue-100/90 font-medium">
                RIS NextGen Unified Learning Hub
              </p>
            </div>
          </div>
          <p className="text-xs text-blue-100/90">
            Access your live cohorts, class recordings, and assignment feedback.
          </p>
        </div>

        <div className="p-6">
          {isLoggedIn ? (
            <div className="text-center py-6">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center mb-3">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0A1A33] mb-1">
                Welcome Back, Learner!
              </h4>
              <p className="text-xs text-[#5B6B82] mb-6">
                You have successfully authenticated into the RIS NextGen Learning Management System.
              </p>
              <CTAButton to="/lms" variant="gradient" size="md" onClick={handleClose} fullWidth>
                Open LMS Portal
              </CTAButton>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              {resetNotice && (
                <div className="p-3 rounded-xl bg-[#EAF5FF] text-[#0B3A8C] text-xs font-semibold">
                  {resetNotice}
                </div>
              )}

              <div>
                <label
                  htmlFor="login-modal-email"
                  className="block text-xs font-semibold text-[#0A1A33] uppercase tracking-wider mb-1"
                >
                  Email Address / Student ID
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#5B6B82] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-modal-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="learner@risnextgen.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D8E8F8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1565C0]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label
                    htmlFor="login-modal-password"
                    className="block text-xs font-semibold text-[#0A1A33] uppercase tracking-wider"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setResetNotice('Password reset instructions sent if this email is registered.')}
                    className="text-xs text-[#1565C0] hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#5B6B82] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-modal-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D8E8F8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1565C0]"
                  />
                </div>
              </div>

              <CTAButton
                type="submit"
                variant="gradient"
                size="md"
                fullWidth
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In to LMS'}
              </CTAButton>

              <div className="text-center pt-2">
                <span className="text-xs text-[#5B6B82]">
                  New learner?{' '}
                  <button
                    type="button"
                    onClick={handleClose}
                    className="text-[#1565C0] font-semibold hover:underline cursor-pointer"
                  >
                    Explore courses to enroll
                  </button>
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
