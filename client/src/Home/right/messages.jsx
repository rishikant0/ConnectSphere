import React, { useEffect, useRef } from "react";
import Message from "../../Component/message.jsx";
import useGetMessages from "../../hooks/useGetMessages";
import useListenMessages from "../../hooks/useListenMessages";

const Messages = () => {
  const { messages, loading } = useGetMessages();
  useListenMessages();
  const lastMessageRef = useRef();

  useEffect(() => {
    setTimeout(() => {
      lastMessageRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, [messages]);

  return (
    <div className="flex-1 overflow-auto p-4 scrollbar-hide">
      {!loading &&
        messages.length > 0 &&
        messages.map((message) => (
          <div key={message._id} ref={lastMessageRef}>
            <Message message={message} />
          </div>
        ))}

      {loading && (
        <div className="flex flex-col gap-4 w-full p-4">
          <div className="skeleton h-16 w-full bg-white/5"></div>
          <div className="skeleton h-16 w-full bg-white/5"></div>
          <div className="skeleton h-16 w-full bg-white/5"></div>
        </div>
      )}

      {!loading && messages.length === 0 && (
        <p className="text-center text-gray-400 mt-10">
          Send a message to start the conversation
        </p>
      )}
    </div>
  );
};

export default Messages;