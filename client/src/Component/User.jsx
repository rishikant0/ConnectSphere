import React from "react";
import useConversation from "../store/useConversation";
import { useSocketContext } from "../context/SocketProvider";

const User = ({ user }) => {
  const { selectedConversation, setSelectedConversation } = useConversation();
  const isSelected = selectedConversation?._id === user._id;
  const { onlineUsers } = useSocketContext();
  const isOnline = onlineUsers.includes(user._id);

  if (!user) return null; // prevent crash

  return (
    <div
      className={`p-3 border-b border-gray-700/50 hover:bg-white/10 cursor-pointer transition-all duration-200 ${
        isSelected ? "bg-white/20" : ""
      }`}
      onClick={() => setSelectedConversation(user)}
    >
      <div className="flex items-center relative">

        <img
          src={user?.profilePic || "https://avatar.iran.liara.run/public/boy"}
          className="w-12 h-12 rounded-full mr-3 border-2 border-indigo-500/50 p-0.5"
          alt="profile"
        />
        {isOnline && (
          <span className="absolute bottom-0 left-9 w-3.5 h-3.5 bg-green-500 border-2 border-gray-900 rounded-full"></span>
        )}

        <div className="ml-2">
          <h1 className="font-bold">{user?.name}</h1>
          <span className="text-sm text-gray-400">{user?.email}</span>
        </div>

      </div>
    </div>
  );
};

export default User;