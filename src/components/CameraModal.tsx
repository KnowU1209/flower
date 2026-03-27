import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Camera, RefreshCw, Sparkles } from 'lucide-react';

interface CameraModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCapture: (base64: string) => void;
}

export const CameraModal: React.FC<CameraModalProps> = ({ isOpen, onClose, onCapture }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isInitializing, setIsInitializing] = useState(true);

    const stopCamera = useCallback(() => {
        setStream(prevStream => {
            if (prevStream) {
                prevStream.getTracks().forEach(track => track.stop());
            }
            return null;
        });
    }, []);

    const startCamera = useCallback(async () => {
        setIsInitializing(true);
        setError(null);

        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            setError('您的浏览器似乎不支持访问摄像头，或者当前处于非安全环境（HTTP）。请尝试使用 HTTPS 或 localhost 访问。');
            setIsInitializing(false);
            return;
        }

        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: { ideal: 'environment' } },
                audio: false
            });

            setStream(stream);

            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                // Wait for video metadata to load before playing to avoid interruptions
                videoRef.current.onloadedmetadata = () => {
                    videoRef.current?.play().catch(e => {
                        console.error("Autoplay failed:", e);
                    });
                };
            }
        } catch (err) {
            console.error('Error accessing camera:', err);
            setError('无法开启摄像头。请确保权限已开启，且没有其他程序正在使用摄像头。');
            setIsInitializing(false);
        }
    }, []);

    useEffect(() => {
        if (isOpen) {
            startCamera();
        } else {
            stopCamera();
        }
        return () => {
            // Functional stop handles safety
            stopCamera();
        };
    }, [isOpen, startCamera, stopCamera]);

    const capturePhoto = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            const context = canvas.getContext('2d');

            if (context) {
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                context.drawImage(video, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
                onCapture(dataUrl);
                onClose();
            }
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-2xl bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10"
            >
                <div className="p-6 border-b border-white/10 flex justify-between items-center bg-zinc-900">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
                            <Camera size={20} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">拍照识别</h3>
                            <p className="text-xs text-zinc-500">对准花卉，保持画面清晰</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/10 rounded-full text-zinc-400 transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
                    {isInitializing && (
                        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-white bg-zinc-900">
                            <RefreshCw className="animate-spin mb-4 text-primary" size={40} />
                            <p className="text-sm font-medium">正在开启摄像头...</p>
                        </div>
                    )}

                    {error && (
                        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center p-8 bg-zinc-900">
                            <div className="w-16 h-16 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center mb-6">
                                <X size={32} />
                            </div>
                            <h4 className="text-xl font-bold text-white mb-2">出错了</h4>
                            <p className="text-zinc-400 mb-8">{error}</p>
                            <button
                                onClick={startCamera}
                                className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors font-bold"
                            >
                                重试
                            </button>
                        </div>
                    )}

                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        onLoadedMetadata={() => setIsInitializing(false)}
                        onCanPlay={() => setIsInitializing(false)}
                        onPlaying={() => setIsInitializing(false)}
                        className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 pointer-events-none border-[40px] border-black/20">
                        <div className="w-full h-full border-2 border-dashed border-white/30 rounded-2xl relative">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Sparkles className="text-white/20" size={100} />
                            </div>
                        </div>
                    </div>

                    <canvas ref={canvasRef} className="hidden" />
                </div>

                <div className="p-8 flex justify-center bg-zinc-900">
                    <button
                        onClick={capturePhoto}
                        disabled={!stream || isInitializing}
                        className="group relative w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
                    >
                        <div className="w-16 h-16 rounded-full border-4 border-zinc-900" />
                        <div className="absolute inset-0 rounded-full border-4 border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                </div>
            </motion.div>
        </div>
    );
};
