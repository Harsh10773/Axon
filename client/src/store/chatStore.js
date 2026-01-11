import { create } from 'zustand';
import axios from 'axios';

const API_BASE = 'http://localhost:5001/api';

const useChatStore = create((set, get) => ({
    currentUser: JSON.parse(localStorage.getItem('chat_user')) || null,
    activeWorkspace: 'axon',
    currentChannel: 'general',
    channels: {
        axon: [
            { id: 'general', name: 'general', type: 'channel' },
            { id: 'engineers', name: 'engineers', type: 'channel' },
            { id: 'design-system', name: 'design-system', type: 'channel' },
        ],
        community: [
            { id: 'lobby', name: 'lobby', type: 'channel' },
            { id: 'showcase', name: 'showcase', type: 'channel' },
        ]
    },
    friends: [],
    setActiveWorkspace: (workspaceId) => set({ activeWorkspace: workspaceId }),

    addChannel: (workspaceId, name) => set((state) => {
        const newChannel = { id: name.toLowerCase().replace(/\s+/g, '-'), name, type: 'channel' };
        return {
            channels: {
                ...state.channels,
                [workspaceId]: [...(state.channels[workspaceId] || []), newChannel]
            }
        };
    }),
    allUsers: [],
    history: {}, // { channelId: [messages] }

    setCurrentUser: (user) => {
        localStorage.setItem('chat_user', JSON.stringify(user));
        set({ currentUser: user });
        if (user) get().fetchFriends();
    },

    logout: () => {
        localStorage.removeItem('chat_user');
        set({ currentUser: null, friends: [], history: {}, currentChannel: 'general', activeWorkspace: 'axon' });
    },

    setCurrentChannel: (channelId) => {
        set({ currentChannel: channelId });
        get().fetchHistory(channelId);
    },

    fetchFriends: async () => {
        const { currentUser } = get();
        if (!currentUser) return;
        try {
            // Re-fetch user to get populated friends
            const res = await axios.post(`${API_BASE}/users/login`, { username: currentUser.username });
            set({ friends: res.data.friends || [], currentUser: res.data });
        } catch (err) {
            console.error('Error fetching friends:', err);
        }
    },

    fetchAllUsers: async () => {
        try {
            const res = await axios.get(`${API_BASE}/users`);
            set({ allUsers: res.data });
        } catch (err) {
            console.error('Error fetching all users:', err);
        }
    },

    addFriend: async (friendUsername) => {
        const { currentUser } = get();
        try {
            const res = await axios.post(`${API_BASE}/friends/add`, {
                userId: currentUser._id,
                friendUsername
            });
            set({ friends: res.data.friends, currentUser: res.data });
            return true;
        } catch (err) {
            console.error('Error adding friend:', err.response?.data?.error || err.message);
            return false;
        }
    },

    fetchHistory: async (channelId) => {
        try {
            const res = await axios.get(`${API_BASE}/messages/${channelId}`);
            set((state) => ({
                history: { ...state.history, [channelId]: res.data }
            }));
        } catch (err) {
            console.error('Error fetching history:', err);
        }
    }
}));

export default useChatStore;
