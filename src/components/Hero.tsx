import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Camera, Image as ImageIcon, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CameraModal } from './CameraModal';

interface HeroProps {
  onImageUpload: (base64: string) => void;
  isLoading: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onImageUpload, isLoading }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        onImageUpload(base64);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false,
    onDragEnter: () => setIsDragging(true),
    onDragLeave: () => setIsDragging(false),
  });

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-light text-primary text-sm font-bold mb-6 tracking-wide uppercase">
            <Sparkles size={16} />
            <span>YOLOv8模型智能识别</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-zinc-900 mb-6 font-serif">
            发现身边的 <span className="text-primary italic">每一朵花</span>
          </h1>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto mb-12 leading-relaxed">
            只需一张照片，即可在几秒钟内识别任何花卉。获取详细的植物学信息、花语及专业的养护建议。
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div
            {...getRootProps()}
            className={`relative group cursor-pointer transition-all duration-500 rounded-3xl border-2 border-dashed p-12 flex flex-col items-center justify-center gap-6 overflow-hidden
              ${isDragActive ? 'border-primary bg-primary-light/50 scale-[1.02]' : 'border-zinc-200 bg-white hover:border-primary hover:bg-zinc-50'}
              ${isLoading ? 'pointer-events-none opacity-50' : ''}`}
          >
            <input {...getInputProps()} />

            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-500
              ${isDragActive ? 'bg-primary text-white rotate-12' : 'bg-zinc-100 text-zinc-400 group-hover:bg-primary group-hover:text-white group-hover:rotate-6'}`}>
              {isLoading ? (
                <Loader2 className="animate-spin" size={40} />
              ) : (
                <Upload size={40} />
              )}
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-zinc-900">
                {isLoading ? '正在识别中...' : '点击或拖拽图片到这里'}
              </h3>
              <p className="text-zinc-500">支持 JPG, PNG, WEBP 格式，最大 10MB</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
              <button className="btn-primary">
                <ImageIcon size={20} />
                <span>选择文件</span>
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsCameraOpen(true);
                }}
              >
                <Camera size={20} />
                <span>拍照识别</span>
              </button>
            </div>

            <AnimatePresence>
              {isCameraOpen && (
                <CameraModal
                  isOpen={isCameraOpen}
                  onClose={() => setIsCameraOpen(false)}
                  onCapture={onImageUpload}
                />
              )}
            </AnimatePresence>

            {/* Decorative corners */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-zinc-200 rounded-tl-xl group-hover:border-primary transition-colors" />
            <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-zinc-200 rounded-tr-xl group-hover:border-primary transition-colors" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-zinc-200 rounded-bl-xl group-hover:border-primary transition-colors" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-zinc-200 rounded-br-xl group-hover:border-primary transition-colors" />
          </div>
        </motion.div>

        <div className="mt-12 flex items-center justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-200 rounded-full" />
            <span className="text-sm font-medium">99% 准确率</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-200 rounded-full" />
            <span className="text-sm font-medium">10,000+ 品种</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-200 rounded-full" />
            <span className="text-sm font-medium">极速识别</span>
          </div>
        </div>
      </div>
    </section>
  );
};
