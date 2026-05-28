import React from "react";
import { userAuth } from "../context/AuthProvider";

const Message = ({ message }) => {
  const { authUser } = userAuth();
  const fromMe = message.senderId === authUser._id;
  const chatClassName = fromMe ? "chat-end" : "chat-start";
  const bubbleBgColor = fromMe ? "bg-indigo-600" : "bg-gray-700";
  const formattedTime = new Date(message.createdAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`chat ${chatClassName} mb-2`}>
      <div className="chat-image avatar">
        <div className="w-10 rounded-full">
          <img
            alt="User Avatar"
            src={
              fromMe
                ? "https://avatar.iran.liara.run/public/boy"
                : "https://avatar.iran.liara.run/public/boy"
            }
          />
        </div>
      </div>
      <div className={`chat-bubble text-white ${bubbleBgColor} shadow-md border-none px-4 py-2 rounded-2xl max-w-[80%]`}>
        {message.message}
      </div>
      <div className="chat-footer opacity-50 text-xs flex gap-1 items-center text-gray-400 mt-1">
        {formattedTime}
      </div>
    </div>
  );
};

export default Message;