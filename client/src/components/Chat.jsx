import React, { useState, useEffect, useRef } from 'react';
import { useSocket } from '../context/SocketContext';
import { Send, Smile } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Chat = ({ roomId, user }) => {
  const socket = useSocket();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState('');
  const scrollRef = useRef();

  useEffect(() => {
    if (!socket) return;

    socket.on('chat-message', (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socket.on('typing', ({ userName }) => {
      setTyping(`${userName} is typing...`);
      setTimeout(() => setTyping(''), 3000);
    });

    return () => {
      socket.off('chat-message');
      socket.off('typing');
    };
  }, [socket]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim() && socket) {
      socket.emit('chat-message', { roomId, message, sender: user.name });
      setMessage('');
    }
  };

  const handleTyping = () => {
    socket.emit('typing', { roomId, userName: user.name });
  };

  return (
    <div className="flex flex-col h-full glass-morphism overflow-hidden">
      <div className="p-4 border-b border-white/10">
        <h3 className="font-semibold">In-call Messages</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex flex-col ${
              msg.sender === user.name ? 'items-end' : 'items-start'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-gray-400">{msg.sender}</span>
              <span className="text-[10px] text-gray-500">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <div
              className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                msg.sender === user.name
                  ? 'bg-indigo-600 rounded-tr-none'
                  : 'bg-white/10 rounded-tl-none'
              }`}
            >
              {msg.message}
            </div>
          </div>
        ))}
        <div ref={scrollRef} />
      </div>

      {typing && (
        <div className="px-4 py-1 text-xs text-gray-400 italic">
          {typing}
        </div>
      )}

      <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10">
        <div className="relative flex items-center gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleTyping}
            placeholder="Send a message..."
            className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            className="p-2 bg-indigo-600 rounded-full hover:bg-indigo-700 transition-colors"
          >
            <Send size={18} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default Chat;
