import React from 'react';
import { Upload, Cpu, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <Upload size={32} />,
      title: "上传照片",
      description: "拍摄或从相册中选择一张清晰的花卉照片上传。"
    },
    {
      icon: <Cpu size={32} />,
      title: "YOLOv8模型智能识别",
      description: "我们的 YOLOv8 深度学习模型将实时分析花卉特征并进行精准匹配。"
    },
    {
      icon: <BookOpen size={32} />,
      title: "获取知识",
      description: "获取花卉名称、科学分类、花语及专业的养护建议。"
    }
  ];

  return (
    <section className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">识别流程</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative text-center group"
            >
              <div className="w-20 h-20 mx-auto bg-white rounded-3xl shadow-lg flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-zinc-900 mb-4">{step.title}</h3>
              <p className="text-zinc-600 leading-relaxed">{step.description}</p>

              {index < 2 && (
                <div className="hidden lg:block absolute top-10 left-[70%] w-1/2 h-px bg-zinc-200" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
