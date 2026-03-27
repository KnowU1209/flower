import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { RecentRecord } from '../types';

interface HistoryViewProps {
    user: any;
    onBack: () => void;
    onRecordClick: (record: RecentRecord) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ user, onBack, onRecordClick }) => {
    const [records, setRecords] = useState<RecentRecord[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAllRecords = async () => {
            if (!user) {
                setLoading(false);
                return;
            }

            try {
                const { data, error } = await supabase
                    .from('records')
                    .select('*')
                    .eq('user_id', user.id)
                    .order('created_at', { ascending: false });

                if (error) throw error;

                if (data) {
                    const formattedRecords = data.map(record => ({
                        id: record.id,
                        name: record.name,
                        image: record.image_url,
                        date: record.created_at ? new Date(record.created_at).toISOString().split('T')[0] : '未知',
                        scientificName: record.scientific_name,
                        description: record.description,
                        family: record.family,
                        bloomTime: record.bloom_time,
                        water: record.water,
                        light: record.light
                    }));
                    setRecords(formattedRecords);
                }
            } catch (error) {
                console.error('Error fetching history:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchAllRecords();
    }, [user]);

    return (
        <div className="min-h-screen bg-zinc-50 pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={onBack}
                        className="p-2 hover:bg-zinc-200 rounded-full transition-colors"
                    >
                        <ArrowLeft size={24} className="text-zinc-600" />
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-zinc-900">完整的历史记录</h1>
                        <p className="text-zinc-500 mt-1">查看您过去识别的所有花卉</p>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <Loader2 className="animate-spin text-primary mb-4" size={48} />
                        <p className="text-zinc-500 font-medium">加载历史记录中...</p>
                    </div>
                ) : records.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-zinc-100">
                        <div className="w-20 h-20 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Calendar size={32} className="text-zinc-400" />
                        </div>
                        <h3 className="text-xl font-bold text-zinc-900 mb-2">暂无历史记录</h3>
                        <p className="text-zinc-500">
                            您还没有成功识别过任何花卉。去首页上传一张图片试试吧！
                        </p>
                        <button
                            onClick={onBack}
                            className="mt-6 btn-primary px-8 py-3"
                        >
                            返回首页
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {records.map((record, index) => (
                            <motion.div
                                key={record.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                onClick={() => onRecordClick(record)}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-zinc-100 group hover:shadow-xl transition-all duration-300 cursor-pointer"
                            >
                                <div className="aspect-square overflow-hidden relative">
                                    <img
                                        src={record.image}
                                        alt={record.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        referrerPolicy="no-referrer"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                                <div className="p-4">
                                    <h3 className="font-bold text-zinc-900 group-hover:text-primary transition-colors truncate">
                                        {record.name}
                                    </h3>
                                    <div className="flex items-center gap-2 text-zinc-400 text-xs mt-2">
                                        <Calendar size={12} />
                                        <span>{record.date}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
