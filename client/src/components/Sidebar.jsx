import React, { useState } from 'react';
import { ChevronDown, Plus, Hash, UserCircle, Settings, UserPlus, X, Check } from 'lucide-react';
import useChatStore from '../store/chatStore';

const Sidebar = () => {
    const {
        channels,
        activeWorkspace,
        friends,
        currentChannel,
        setCurrentChannel,
        currentUser,
        logout,
        addFriend,
        addChannel
    } = useChatStore();

    const [showAddFriend, setShowAddFriend] = useState(false);
    const [friendInput, setFriendInput] = useState('');

    const [isAddingChannel, setIsAddingChannel] = useState(false);
    const [newChannelName, setNewChannelName] = useState('');

    const workspaceChannels = channels[activeWorkspace] || [];

    const handleAddFriend = async (e) => {
        e.preventDefault();
        if (friendInput.trim()) {
            const success = await addFriend(friendInput);
            if (success) {
                setFriendInput('');
                setShowAddFriend(false);
            } else {
                alert('Could not find user or already friends');
            }
        }
    };

    const handleAddChannel = (e) => {
        e.preventDefault();
        if (newChannelName.trim()) {
            addChannel(activeWorkspace, newChannelName);
            setNewChannelName('');
            setIsAddingChannel(false);
        }
    };

    const openDM = (friend) => {
        const ids = [currentUser._id, friend._id].sort();
        const dmRoomId = `dm_${ids[0]}_${ids[1]}`;
        setCurrentChannel(dmRoomId);
    };

    return (
        <aside className="w-60 bg-brand-sidebar flex flex-col flex-none">
            {/* Header */}
            <div className="h-12 border-b border-[#1A1A1D] px-4 flex items-center justify-between shadow-sm cursor-pointer hover:bg-[#35373C] transition-colors">
                <h2 className="font-black text-white text-sm tracking-tighter uppercase italic">AXON // {activeWorkspace}</h2>
                <ChevronDown size={18} className="text-slate-400" />
            </div>

            <div className="flex-1 overflow-y-auto pt-3 custom-scrollbar">
                {/* Channels Section */}
                <div className="px-2 mb-4">
                    <div className="flex items-center justify-between px-2 mb-1 group cursor-pointer">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider group-hover:text-slate-200">Nodes</span>
                        <Plus
                            size={14}
                            className="text-slate-400 hover:text-white"
                            onClick={() => setIsAddingChannel(true)}
                        />
                    </div>

                    {isAddingChannel && (
                        <form onSubmit={handleAddChannel} className="px-2 mb-2 flex items-center gap-1">
                            <input
                                type="text"
                                placeholder="node-name"
                                className="flex-1 bg-[#1E1F22] border border-[#313338] text-xs px-2 py-1.5 rounded outline-none text-brand-bubble-user font-bold"
                                value={newChannelName}
                                onChange={(e) => setNewChannelName(e.target.value)}
                                autoFocus
                            />
                            <button type="submit" className="text-green-500 hover:text-green-400">
                                <Check size={14} />
                            </button>
                            <button type="button" onClick={() => setIsAddingChannel(false)} className="text-red-500 hover:text-red-400">
                                <X size={14} />
                            </button>
                        </form>
                    )}

                    <div className="space-y-0.5">
                        {workspaceChannels.map((channel) => (
                            <div
                                key={channel.id}
                                onClick={() => setCurrentChannel(channel.id)}
                                className={`flex items-center px-2 py-1.5 rounded group cursor-pointer transition-colors ${currentChannel === channel.id ? 'bg-[#3F4147] text-white' : 'text-slate-400 hover:bg-[#35373C] hover:text-slate-200'
                                    }`}
                            >
                                <Hash size={18} className="mr-1.5 opacity-40 group-hover:opacity-100 transition-opacity" />
                                <span className="text-[14px] font-semibold">{channel.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Friends / Direct Messages */}
                <div className="px-2 mb-4">
                    <div className="flex items-center justify-between px-2 mb-1 group cursor-pointer">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider group-hover:text-slate-200">Synchronized</span>
                        <UserPlus
                            size={14}
                            className="text-slate-400 hover:text-white"
                            onClick={(e) => { e.stopPropagation(); setShowAddFriend(!showAddFriend); }}
                        />
                    </div>

                    {showAddFriend && (
                        <form onSubmit={handleAddFriend} className="px-2 mb-2">
                            <input
                                type="text"
                                placeholder="Search username..."
                                className="w-full bg-[#1E1F22] border border-[#313338] text-xs px-2 py-1.5 rounded outline-none text-white focus:border-brand-bubble-user"
                                value={friendInput}
                                onChange={(e) => setFriendInput(e.target.value)}
                                autoFocus
                            />
                        </form>
                    )}

                    <div className="space-y-0.5">
                        {friends.length === 0 && !showAddFriend && (
                            <p className="px-2 text-[10px] text-slate-600 font-medium italic opacity-50">No active syncs.</p>
                        )}
                        {friends.map((friend) => {
                            const ids = [currentUser._id, friend._id].sort();
                            const dmRoomId = `dm_${ids[0]}_${ids[1]}`;
                            const isActive = currentChannel === dmRoomId;

                            return (
                                <div
                                    key={friend._id}
                                    onClick={() => openDM(friend)}
                                    className={`flex items-center px-2 py-1.5 rounded group cursor-pointer transition-colors ${isActive ? 'bg-[#3F4147] text-white' : 'text-slate-400 hover:bg-[#35373C] hover:text-slate-200'
                                        }`}
                                >
                                    <div className="relative mr-2">
                                        <img
                                            src={friend.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${friend.username}`}
                                            className="w-6 h-6 rounded-full grayscale group-hover:grayscale-0 transition-all opacity-70 group-hover:opacity-100"
                                            alt="avatar"
                                        />
                                        <div className={`absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full border-[2px] border-brand-sidebar ${friend.status === 'online' ? 'bg-cyan-400' : 'bg-slate-600'}`} />
                                    </div>
                                    <span className="text-[14px] font-medium truncate">{friend.username}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* User Footer */}
            <div className="bg-[#111214] p-2 flex items-center gap-2 border-t border-[#1E1F22]">
                <div className="w-8 h-8 rounded-[10px] bg-slate-800 overflow-hidden ring-1 ring-white/10 group cursor-pointer">
                    <img src={currentUser?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=user"} alt="avatar" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-xs font-black text-white truncate leading-tight tracking-tight uppercase">{currentUser?.username || "Guest"}</p>
                    <p className="text-[10px] text-slate-500 font-bold leading-tight">STATUS: ONLINE</p>
                </div>
                <div className="flex gap-1">
                    <Settings
                        size={16}
                        className="text-slate-500 hover:text-cyan-400 cursor-pointer transition-colors"
                        onClick={() => logout()}
                    />
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
