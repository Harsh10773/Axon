import React from 'react';
import { motion } from 'framer-motion';
import { PhoneOff, Mic, Video, Maximize2, MoreHorizontal } from 'lucide-react';

const VideoCallUI = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <motion.div
            drag
            dragConstraints={{ left: -500, right: 0, top: 0, bottom: 500 }}
            initial={{ scale: 0, opacity: 0, x: 200, y: -200 }}
            animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
            className="absolute top-20 right-8 w-80 h-48 bg-[#111214] rounded-xl shadow-2xl overflow-hidden z-[100] border border-[#35363C] cursor-grab active:cursor-grabbing"
        >
            {/* Video Content Mock */}
            <div className="relative h-full w-full bg-slate-900">
                <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
                    className="w-full h-full object-cover opacity-80"
                    alt="caller"
                />

                {/* Actions Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-center gap-3">
                    <button className="w-8 h-8 rounded-full bg-[#313338] hover:bg-[#404249] flex items-center justify-center text-white transition-colors">
                        <Mic size={16} />
                    </button>
                    <button className="w-8 h-8 rounded-full bg-[#313338] hover:bg-[#404249] flex items-center justify-center text-white transition-colors">
                        <Video size={16} />
                    </button>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-full bg-[#F23F42] hover:bg-[#D83639] flex items-center justify-center text-white transition-colors"
                    >
                        <PhoneOff size={16} />
                    </button>
                </div>

                {/* Small PIP inside (Current User) */}
                <div className="absolute top-3 right-3 w-20 h-14 bg-black rounded-md border border-white/20 overflow-hidden">
                    <img
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=user"
                        className="w-full h-full object-cover"
                        alt="me"
                    />
                </div>

                <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] text-white font-bold flex items-center gap-1">
                    <div className="w-1 h-1 bg-red-500 rounded-full animate-pulse" />
                    LIVE
                </div>
            </div>
        </motion.div>
    );
};

export default VideoCallUI;
