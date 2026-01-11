import React from 'react';
import { motion } from 'framer-motion';

const TypingIndicator = ({ typingUsers }) => {
    const users = Object.keys(typingUsers);

    if (users.length === 0) return null;

    return (
        <div className="absolute -top-6 left-1 flex items-center gap-2">
            <div className="flex gap-1 bg-[#EBEDEF] px-2 py-1 rounded-full shadow-sm">
                <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
                    className="w-1.5 h-1.5 bg-slate-400 rounded-full"
                />
                <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut", delay: 0.1 }}
                    className="w-1.5 h-1.5 bg-slate-400 rounded-full"
                />
                <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut", delay: 0.2 }}
                    className="w-1.5 h-1.5 bg-slate-400 rounded-full"
                />
            </div>
            <span className="text-[11px] font-bold text-slate-500 italic">
                {users.length === 1 ? `${users[0]} is typing...` : 'Several people are typing...'}
            </span>
        </div>
    );
};

export default TypingIndicator;
