import React, { useState } from 'react';
import { IdentifyResponse } from '../types';
import { motion } from 'motion/react';
import {
  Droplets,
  Sun,
  Calendar,
  Leaf,
  Share2,
  Download,
  Heart,
  ArrowLeft,
  CheckCircle2,
  Info
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ResultViewProps {
  data: IdentifyResponse;
  onBack: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ data, onBack }) => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const activeFlower = data.flowers?.[activeTabIndex] || data.flowers?.[0];
  if (!activeFlower) return null;

  const confidencePercent = (activeFlower.confidence * 100).toFixed(1);

  return (
    <section className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onBack}
        className="flex items-center gap-2 text-zinc-500 hover:text-primary transition-colors mb-8 group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        <span className="font-medium">返回首页</span>
      </motion.button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left: Image with YOLO-style bounding box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square bg-zinc-100"
        >
          <img
            src={data.image}
            alt="识别结果"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />

          <div className="absolute bottom-6 right-6 flex gap-3">
            <button className="w-12 h-12 rounded-full glass-morphism flex items-center justify-center text-zinc-900 hover:bg-primary hover:text-white transition-all">
              <Heart size={20} />
            </button>
            <button className="w-12 h-12 rounded-full glass-morphism flex items-center justify-center text-zinc-900 hover:bg-primary hover:text-white transition-all">
              <Share2 size={20} />
            </button>
            <button className="w-12 h-12 rounded-full glass-morphism flex items-center justify-center text-zinc-900 hover:bg-primary hover:text-white transition-all">
              <Download size={20} />
            </button>
          </div>
        </motion.div>

        {/* Right: Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          {/* Tab Bar for Multiple Flowers */}
          {data.flowers && data.flowers.length > 1 && (
            <div className="flex gap-2 pb-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
              {data.flowers.map((flower, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTabIndex(idx)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-bold transition-all border ${activeTabIndex === idx
                      ? 'bg-primary border-primary text-white shadow-md'
                      : 'bg-white border-zinc-200 text-zinc-600 hover:border-primary hover:text-primary'
                    }`}
                >
                  {flower.name} ({Math.round(flower.confidence * 100)}%)
                </button>
              ))}
            </div>
          )}

          <motion.div
            key={activeTabIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-primary-light text-primary text-xs font-bold uppercase tracking-wider">
                  识别成功
                </span>
                <span className="text-zinc-400 text-sm">识别时间: {new Date().toLocaleString()}</span>
              </div>
              <h1 className="text-5xl font-bold text-zinc-900 mb-2 font-serif">{activeFlower.name}</h1>
              <p className="text-xl italic text-zinc-500 font-serif">{activeFlower.scientificName}</p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-100">
              <div className="flex items-center gap-2 mb-4 text-zinc-900 font-bold">
                <Info size={18} className="text-primary" />
                <span>植物描述</span>
              </div>
              <div className="markdown-body">
                <ReactMarkdown>{activeFlower.description}</ReactMarkdown>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl border border-zinc-100 bg-white flex items-center gap-4 group hover:border-primary transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary-light text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Leaf size={24} />
                </div>
                <div>
                  <p className="text-xs text-zinc-400 uppercase font-bold tracking-wider">科属</p>
                  <p className="font-bold text-zinc-900">{activeFlower.care.family}</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl border border-zinc-100 bg-white flex items-center gap-4 group hover:border-primary transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary-light text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Calendar size={24} />
                </div>
                <div>
                  <p className="text-xs text-zinc-400 uppercase font-bold tracking-wider">花期</p>
                  <p className="font-bold text-zinc-900">{activeFlower.care.bloomTime}</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl border border-zinc-100 bg-white flex items-center gap-4 group hover:border-primary transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary-light text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Droplets size={24} />
                </div>
                <div>
                  <p className="text-xs text-zinc-400 uppercase font-bold tracking-wider">浇水</p>
                  <p className="font-bold text-zinc-900">{activeFlower.care.water}</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl border border-zinc-100 bg-white flex items-center gap-4 group hover:border-primary transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary-light text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Sun size={24} />
                </div>
                <div>
                  <p className="text-xs text-zinc-400 uppercase font-bold tracking-wider">光照</p>
                  <p className="font-bold text-zinc-900">{activeFlower.care.light}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button className="btn-primary flex-1">
                <span>保存到收藏夹</span>
              </button>
              <button className="btn-secondary flex-1">
                <span>查看更多养护知识</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
