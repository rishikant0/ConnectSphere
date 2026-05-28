import React, { useEffect, useState } from "react";
import Chatuser from "./chatuser.jsx";
import Messages from "./messages.jsx";
import { TiMessages } from "react-icons/ti";
import useConversation from "../../store/useConversation";
import { userAuth } from "../../context/AuthProvider";
import useSendMessage from "../../hooks/useSendMessage";

const Right = () => {
  const { selectedConversation, setSelectedConversation } = useConversation();

  useEffect(() => {
    // cleanup function (unmounts)
    return () => setSelectedConversation(null);
  }, [setSelectedConversation]);

  return (
    <div className="w-full md:w-[70%] flex flex-col bg-white/5 backdrop-blur-lg border-l border-white/10 h-screen">
      {!selectedConversation ? (
        <NoChatSelected />
      ) : (
        <>
          <Chatuser />
          <div className="flex-1 overflow-auto scrollbar-hide">
            <Messages />
          </div>
          <MessageInput />
        </>
      )}
    </div>
  );
};

export default Right;

const NoChatSelected = () => {
  const { authUser } = userAuth();
  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="px-4 text-center sm:text-xl md:text-2xl text-white font-semibold flex flex-col items-center gap-4">
        <div className="p-4 bg-white/10 rounded-full animate-bounce">
          <TiMessages className="text-5xl md:text-7xl text-indigo-400" />
        </div>
        <div className="space-y-1">
          <p className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Welcome 👋 {authUser?.name}
          </p>
          <p className="text-gray-400 font-medium">Select a friend to start chatting</p>
        </div>
      </div>
    </div>
  );
};

const MessageInput = () => {
  const [message, setMessage] = useState("");
  const { loading, sendMessage } = useSendMessage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    await sendMessage(message);
    setMessage("");
  };

  return (
    <form className="px-6 py-4 bg-white/5 border-t border-white/10" onSubmit={handleSubmit}>
      <div className="w-full relative group">
        <input
          type="text"
          className="w-full pl-4 pr-12 py-3 bg-white/10 border border-white/10 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all duration-300"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading || !message.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-700 text-white rounded-xl transition-all duration-200"
        >
          {loading ? (
            <div className="loading loading-spinner loading-xs"></div>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          )}
        </button>
      </div>
    </form>
  );
};