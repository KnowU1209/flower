import React from 'react';
import { RecentRecord } from '../types';
import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';

interface RecentRecordsProps {
  records: RecentRecord[];
  onViewAll: () => void;
  onRecordClick: (record: RecentRecord) => void;
}

export const RecentRecords: React.FC<RecentRecordsProps> = ({ records, onViewAll, onRecordClick }) => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-bold text-zinc-900 mb-2">最近识别记录</h2>
          <p className="text-zinc-500">
            {records.length > 0 ? "查看您最近识别的花卉" : "还没有记录，快去上传第一张花卉图片吧！"}
          </p>
        </div>
        {records.length > 0 && (
          <button
            onClick={onViewAll}
            className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all"
          >
            <span>查看全部</span>
            <ArrowRight size={20} />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {records.map((record, index) => (
          <motion.div
            key={record.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group cursor-pointer"
            onClick={() => onRecordClick(record)}
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-4 shadow-lg flower-card-hover">
              <img
                src={record.image}
                alt={record.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <button className="w-full py-2 bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-xl text-sm font-bold hover:bg-white/30 transition-colors">
                  查看详情
                </button>
              </div>
            </div>
            <h3 className="text-lg font-bold text-zinc-900 group-hover:text-primary transition-colors">{record.name}</h3>
            <div className="flex items-center gap-2 text-zinc-400 text-sm mt-1">
              <Calendar size={14} />
              <span>{record.date}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
