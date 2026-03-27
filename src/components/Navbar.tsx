import React from 'react';
import { Flower2, Search, User, Menu } from 'lucide-react';

interface NavbarProps {
  user?: any;
  onLoginClick: () => void;
  onLogoutClick?: () => void;
  onHomeClick: () => void;
  onHistoryClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onLoginClick, onLogoutClick, onHomeClick, onHistoryClick }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div
            className="flex items-center gap-2 cursor-pointer group"
            onClick={onHomeClick}
          >
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white transition-transform group-hover:rotate-12">
              <Flower2 size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-zinc-900">鲜花识别系统</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-zinc-600 hover:text-primary transition-colors" onClick={(e) => { e.preventDefault(); onHomeClick(); }}>首页</a>
            <a href="#" className="text-sm font-medium text-zinc-600 hover:text-primary transition-colors" onClick={(e) => { e.preventDefault(); onHistoryClick(); }}>识别记录</a>
            <a href="#" className="text-sm font-medium text-zinc-600 hover:text-primary transition-colors" onClick={(e) => e.preventDefault()}>花卉百科</a>
            <a href="#" className="text-sm font-medium text-zinc-600 hover:text-primary transition-colors" onClick={(e) => e.preventDefault()}>关于我们</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-zinc-500 hover:text-primary transition-colors">
              <Search size={20} />
            </button>
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-zinc-700">
                  {user.user_metadata?.username || user.email}
                </span>
                <button
                  onClick={onLogoutClick}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-red-200 text-sm font-medium text-red-600 hover:bg-red-50 transition-all active:scale-95"
                >
                  <span>退出</span>
                </button>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 text-sm font-medium text-zinc-700 hover:bg-zinc-50 transition-all active:scale-95"
              >
                <User size={18} />
                <span>登录 / 注册</span>
              </button>
            )}
            <button className="md:hidden p-2 text-zinc-500">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
