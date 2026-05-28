import React from "react";
import useConversation from "../../store/useConversation";
import { useSocketContext } from "../../context/SocketProvider";

const Chatuser = () => {
  const { selectedConversation } = useConversation();
  const { onlineUsers } = useSocketContext();
  const isOnline = onlineUsers.includes(selectedConversation?._id);

  if (!selectedConversation) return null;

  return (
    <div className="flex items-center gap-3 p-4 bg-white/5 border-b border-white/10 backdrop-blur-md">
      <div className="relative">
        <img
          src={selectedConversation?.profilePic || "https://avatar.iran.liara.run/public/boy"}
          className="w-12 h-12 rounded-full border-2 border-indigo-500/50 p-0.5"
          alt="profile"
        />
        {isOnline && (
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-gray-900 rounded-full"></span>
        )}
      </div>
      <div>
        <h1 className="text-lg font-bold text-white leading-tight">
          {selectedConversation.name}
        </h1>
        <span className={`text-xs font-medium ${isOnline ? "text-green-400" : "text-gray-400"}`}>
          {isOnline ? "Online" : "Offline"}
        </span>
      </div>
    </div>
  );
};

export default Chatuser;