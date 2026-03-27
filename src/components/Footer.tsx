import React from 'react';
import { Flower2, Facebook, Twitter, Instagram, Github, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-900 text-zinc-400 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-white">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Flower2 size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight">鲜花识别系统</span>
            </div>
            <p className="leading-relaxed">
              我们致力于通过 AI 技术，让每个人都能轻松探索自然之美。识别、学习、分享，开启您的绿色生活。
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Github size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">快速链接</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-primary transition-colors">关于我们</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">识别记录</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">花卉百科</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">养护指南</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">常见问题</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">法律条款</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-primary transition-colors">隐私政策</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">服务协议</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cookie 政策</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">版权声明</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">联系我们</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary" />
                <span>3260589257@qq.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary" />
                <span>+86 400-123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-primary" />
                <span>北京市朝阳区科技园区 A 座 101</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 text-center text-sm">
          <p>© {new Date().getFullYear()} 鲜花识别系统. 保留所有权利。</p>
        </div>
      </div>
    </footer>
  );
};
