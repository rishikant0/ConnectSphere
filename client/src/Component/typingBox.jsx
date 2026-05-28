import React from 'react'
import { IoSend } from "react-icons/io5";

export const Typeing = () => {
  return (
    <div className="p-1 bg-gray-500 flex items-center gap-2 ">

      {/* Input */}
      <input
        type="text"
        placeholder="Type a message..."
        className="flex-1 h-5 px-4 rounded-lg outline-none text-black"
      />

      {/* Send Button */}
      <button className="h-12 w-12 bg-blue-500 text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition">
        <IoSend className="text-xl" />
      </button>

    </div>
  )
}