import React from 'react';
import { motion } from 'framer-motion';

const MessageBubble = ({ message, isMe }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
                type: "spring",
                stiffness: 300,
                damping: 20
            }}
            className={`flex ${isMe ? 'justify-end' : 'justify-start'} group`}
        >
            <div className={`flex gap-3 max-w-[70%] ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-slate-200 flex-none overflow-hidden">
                    <img
                        src={isMe ? `https://api.dicebear.com/7.x/avataaars/svg?seed=user` : `https://api.dicebear.com/7.x/avataaars/svg?seed=${message.sender}`}
                        alt="avatar"
                    />
                </div>

                <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-[14px] font-bold text-slate-900">{message.sender}</span>
                        <span className="text-[11px] text-slate-400">
                            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    </div>

                    <div
                        className={`px-4 py-2.5 rounded-2xl text-[15px] leading-relaxed shadow-sm ${isMe
                                ? 'bg-brand-bubble-user text-white rounded-tr-none'
                                : 'bg-brand-bubble-friend text-slate-800 rounded-tl-none'
                            }`}
                    >
                        {message.text}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default MessageBubble;
