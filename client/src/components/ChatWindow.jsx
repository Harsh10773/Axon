import React, { useState, useEffect, useRef } from 'react';
import { Hash, Bell, Pin, Users, Search, HelpCircle, PlusCircle, Gift, Image as ImageIcon, Smile, Send, Video as VideoIcon, AtSign, Settings2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useChatStore from '../store/chatStore';
import { useSocket } from '../hooks/useSocket';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import FileDropZone from './FileDropZone';
import VideoCallUI from './VideoCallUI';

const ChatWindow = () => {
    const { currentChannel, currentUser, friends, activeWorkspace } = useChatStore();
    const { messages, sendMessage, sendTyping, typingUsers } = useSocket(currentChannel);
    const [inputValue, setInputValue] = useState('');
    const [isDragging, setIsDragging] = useState(false);
    const [isVideoCallOpen, setIsVideoCallOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (inputValue.trim()) {
            sendMessage(inputValue, currentUser.username, currentUser._id);
            setInputValue('');
            sendTyping(currentUser.username, false);
        }
    };

    const handleTyping = (e) => {
        setInputValue(e.target.value);
        sendTyping(currentUser.username, e.target.value.length > 0);
    };

    // Determine header title
    let headerTitle = currentChannel;
    let isDM = currentChannel.startsWith('dm_');
    if (isDM) {
        const friendId = currentChannel.replace('dm_', '').replace(currentUser?._id, '').replace('_', '');
        const friend = friends.find(f => f._id === friendId);
        headerTitle = friend ? friend.username : 'Direct Message';
    }

    // Filter messages by search if active
    const filteredMessages = searchQuery
        ? messages.filter(m => m.text.toLowerCase().includes(searchQuery.toLowerCase()))
        : messages;

    return (
        <div
            className="flex-1 flex flex-col h-full bg-brand-chat relative"
            onDragEnter={() => setIsDragging(true)}
        >
            {/* Header */}
            <header className="h-12 border-b border-brand-border px-4 flex items-center justify-between shadow-sm flex-none bg-white/80 backdrop-blur-md z-10">
                <div className="flex items-center gap-3">
                    <div className="bg-slate-100 p-1.5 rounded-lg text-slate-500">
                        {isDM ? <AtSign size={16} /> : <Hash size={16} />}
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-900 leading-none">{headerTitle}</h3>
                        {!isDM && <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 italic">AXON // {activeWorkspace}</p>}
                    </div>
                </div>
                <div className="flex items-center gap-4 text-slate-400">
                    <VideoIcon
                        size={18}
                        className="hover:text-brand-bubble-user cursor-pointer transition-colors"
                        onClick={() => setIsVideoCallOpen(true)}
                    />
                    <Bell size={18} className="hover:text-brand-bubble-user cursor-pointer transition-colors" />
                    <div className="w-[1px] h-4 bg-slate-200 mx-1" />
                    <div className="relative group">
                        <input
                            type="text"
                            placeholder="Deep Search..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-slate-100 text-[11px] font-bold px-3 py-1.5 rounded-lg w-32 outline-none focus:w-48 focus:bg-white focus:ring-1 focus:ring-brand-bubble-user/20 transition-all placeholder:tracking-tighter"
                        />
                        <Search size={12} className="absolute right-2.5 top-2 opacity-50 pointer-events-none" />
                    </div>
                    <Settings2 size={18} className="hover:text-brand-bubble-user cursor-pointer transition-colors" />
                </div>
            </header>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 custom-scrollbar bg-[#F8F9FA]">
                {filteredMessages.length === 0 && (
                    <div className="flex-1 flex flex-col items-center justify-center h-full opacity-30 select-none">
                        <div className="w-20 h-20 bg-white border border-slate-200 rounded-[2rem] mb-6 flex items-center justify-center shadow-sm">
                            {isDM ? <AtSign size={32} className="text-slate-400" /> : <Hash size={32} className="text-slate-400" />}
                        </div>
                        <p className="font-black text-xs uppercase tracking-[0.3em] text-slate-500 italic">No Node Data Found</p>
                    </div>
                )}
                <AnimatePresence initial={false} mode="popLayout">
                    {filteredMessages.map((msg, idx) => (
                        <MessageBubble
                            key={msg._id || idx}
                            message={msg}
                            isMe={msg.senderId === currentUser?._id}
                        />
                    ))}
                </AnimatePresence>
                <div ref={messagesEndRef} />
            </div>

            {/* Footer Area */}
            <div className="px-6 pb-6 pt-2 flex-none bg-[#F8F9FA]">
                <div className="relative max-w-5xl mx-auto">
                    <TypingIndicator typingUsers={typingUsers} />

                    <form onSubmit={handleSend} className="bg-white border border-slate-200 rounded-2xl px-4 py-3 flex items-center gap-4 shadow-sm focus-within:shadow-md transition-shadow">
                        <PlusCircle size={22} className="text-slate-300 hover:text-brand-bubble-user cursor-pointer transition-colors" />
                        <input
                            type="text"
                            value={inputValue}
                            onChange={handleTyping}
                            placeholder={isDM ? `Send sync request to @${headerTitle}` : `Push log to #${headerTitle}`}
                            className="flex-1 bg-transparent border-none outline-none text-[14px] font-medium text-slate-800 placeholder:text-slate-400"
                        />
                        <div className="flex items-center gap-4 text-slate-300">
                            <Gift size={20} className="hover:text-slate-500 cursor-pointer transition-colors" />
                            <ImageIcon size={20} className="hover:text-slate-500 cursor-pointer transition-colors" />
                            <Smile size={20} className="hover:text-slate-500 cursor-pointer transition-colors" />
                            <button type="submit">
                                <Send size={20} className={`${inputValue ? 'text-brand-bubble-user' : 'text-slate-300'} cursor-pointer transition-all ${inputValue ? 'scale-110' : 'scale-100'}`} />
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <FileDropZone isDragging={isDragging} setIsDragging={setIsDragging} />
            <VideoCallUI isOpen={isVideoCallOpen} onClose={() => setIsVideoCallOpen(false)} />
        </div>
    );
};

export default ChatWindow;
