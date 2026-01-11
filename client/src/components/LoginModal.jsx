import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, Terminal } from 'lucide-react';
import axios from 'axios';
import useChatStore from '../store/chatStore';

const LoginModal = () => {
    const [username, setUsername] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { setCurrentUser, currentUser } = useChatStore();

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!username.trim()) return;

        setIsLoading(true);
        try {
            const res = await axios.post('http://localhost:5001/api/users/login', { username });
            setCurrentUser(res.data);
        } catch (err) {
            console.error('Login error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    if (currentUser) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#09090B]/90 backdrop-blur-xl">
            <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-full max-w-sm bg-black border border-white/10 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden p-10 text-center"
            >
                <div className="flex flex-col items-center mb-10">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg transform rotate-45 mb-8">
                        <div className="transform -rotate-45 text-black font-black text-2xl">A</div>
                    </div>
                    <h1 className="text-3xl font-black text-white italic tracking-tighter uppercase">AXON</h1>
                    <p className="text-slate-500 text-xs font-bold mt-2 tracking-widest uppercase opacity-60">Neural Communication Layer</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="text-left">
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 px-1 italic">Identity Key</label>
                        <div className="relative">
                            <Terminal size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-bubble-user" />
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="USER_NAME"
                                className="w-full bg-[#111214] border-2 border-[#1E1F22] focus:border-brand-bubble-user px-10 py-4 rounded-xl outline-none transition-all text-white font-mono text-sm tracking-wider"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-white hover:bg-slate-200 disabled:bg-slate-800 text-black font-black uppercase italic py-4 rounded-xl transition-all flex items-center justify-center gap-2 tracking-tight"
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        ) : (
                            <>
                                <LogIn size={20} className="fill-current" />
                                Initialize Link
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-12 text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] opacity-40 italic">
                    Clean Structuralism // Build 0.4.2
                </div>
            </motion.div>
        </div>
    );
};

export default LoginModal;
