import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, Chrome, Github, ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMSG, setErrorMSG] = useState('');
  const [successMSG, setSuccessMSG] = useState('');

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMSG('');
    setSuccessMSG('');

    try {
      if (mode === 'register') {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              username: username || email.split('@')[0],
            }
          }
        });
        if (error) throw error;
        setSuccessMSG('注册成功！请检查邮箱并验证，或者尝试直接登录。');
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        // Login success
        onClose();
        // Force reload or state update to reflect logged in status
        window.location.reload();
      }
    } catch (error: any) {
      setErrorMSG(error.message || '发生错误，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-[2rem] shadow-2xl overflow-hidden"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 text-zinc-400 hover:text-zinc-900 transition-colors z-10"
            >
              <X size={24} />
            </button>

            <div className="p-8 sm:p-12">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-zinc-900 mb-2 font-serif">
                  {mode === 'login' ? '欢迎回来' : '开启花卉之旅'}
                </h2>
                <p className="text-zinc-500">
                  {mode === 'login' ? '登录您的账号以查看识别记录' : '注册账号以获取更多专业养护建议'}
                </p>
              </div>

              <form className="space-y-4" onSubmit={handleAuth}>
                {errorMSG && <p className="text-red-500 text-sm">{errorMSG}</p>}
                {successMSG && <p className="text-green-500 text-sm">{successMSG}</p>}

                {mode === 'register' && (
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
                    <input
                      type="text"
                      placeholder="用户名 (可选)"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all"
                    />
                  </div>
                )}
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
                  <input
                    type="email"
                    placeholder="邮箱地址"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all"
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
                  <input
                    type="password"
                    placeholder="密码 (至少6位)"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:border-primary focus:bg-white transition-all"
                  />
                </div>

                {mode === 'login' && (
                  <div className="flex justify-end">
                    <button className="text-sm font-medium text-primary hover:underline">忘记密码？</button>
                  </div>
                )}

                <button
                  disabled={loading}
                  type="submit"
                  className="btn-primary w-full py-4 text-lg mt-4 flex items-center justify-center gap-2">
                  <span>{loading ? '请稍候...' : (mode === 'login' ? '立即登录' : '创建账号')}</span>
                  {
                    !loading && <ArrowRight size={20} />
                  }
                </button>
              </form>

              <div className="relative my-10 text-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-zinc-100"></div>
                </div>
                <span className="relative px-4 bg-white text-sm text-zinc-400">或者通过以下方式</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-2 py-3 border border-zinc-100 rounded-2xl hover:bg-zinc-50 transition-all">
                  <Chrome size={20} className="text-zinc-600" />
                  <span className="text-sm font-bold text-zinc-700">Google</span>
                </button>
                <button className="flex items-center justify-center gap-2 py-3 border border-zinc-100 rounded-2xl hover:bg-zinc-50 transition-all">
                  <Github size={20} className="text-zinc-600" />
                  <span className="text-sm font-bold text-zinc-700">GitHub</span>
                </button>
              </div>

              <div className="mt-10 text-center">
                <p className="text-zinc-500">
                  {mode === 'login' ? '还没有账号？' : '已经有账号了？'}
                  <button
                    onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                    className="ml-2 font-bold text-primary hover:underline"
                  >
                    {mode === 'login' ? '立即注册' : '立即登录'}
                  </button>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
