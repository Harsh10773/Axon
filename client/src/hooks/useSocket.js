import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import useChatStore from '../store/chatStore';

const SOCKET_URL = 'http://localhost:5001';

export const useSocket = (channelId) => {
    const socketRef = useRef(null);
    const { history, currentUser } = useChatStore();
    const [liveMessages, setLiveMessages] = useState([]);
    const [typingUsers, setTypingUsers] = useState({});

    // Reset live messages when channel changes
    useEffect(() => {
        setLiveMessages([]);
    }, [channelId]);

    useEffect(() => {
        if (!currentUser) return;

        socketRef.current = io(SOCKET_URL);

        socketRef.current.on('connect', () => {
            console.log('Connected to socket server');
            if (channelId) {
                socketRef.current.emit('join_room', channelId);
            }
        });

        socketRef.current.on('receive_message', (message) => {
            setLiveMessages((prev) => [...prev, message]);
        });

        socketRef.current.on('user_typing', ({ username, isTyping }) => {
            if (username === currentUser.username) return; // ignore self
            setTypingUsers((prev) => {
                const newState = { ...prev };
                if (isTyping) {
                    newState[username] = true;
                } else {
                    delete newState[username];
                }
                return newState;
            });
        });

        return () => {
            if (socketRef.current) {
                socketRef.current.disconnect();
            }
        };
    }, [channelId, currentUser]);

    const sendMessage = (text, sender, senderId) => {
        if (socketRef.current && text.trim()) {
            const messageData = {
                text,
                sender,
                senderId,
                channelId,
                timestamp: new Date(),
            };
            socketRef.current.emit('send_message', messageData);
        }
    };

    const sendTyping = (username, isTyping) => {
        if (socketRef.current && channelId) {
            socketRef.current.emit('typing', { channelId, username, isTyping });
        }
    };

    // Merge history and live messages
    const messages = [...(history[channelId] || []), ...liveMessages];

    return { messages, sendMessage, sendTyping, typingUsers, socket: socketRef.current };
};
