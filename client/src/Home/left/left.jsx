import React from "react";
import Users from "./users.jsx";
import Search from "./search.jsx";
import Logout from "./Logout.jsx";

const Left = () => {
  return (
    <div className="w-full md:w-[30%] h-screen bg-black/20 backdrop-blur-xl text-white flex flex-col border-r border-white/5">
      {/* Header */}
      <div className="p-6 border-b border-white/5">
        <h2 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Messages
        </h2>
      </div>

      {/* Search */}
      <div className="px-4 py-4">
        <Search />
      </div>

      {/* Users List */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-2">
        <Users />
      </div>

      {/* Logout */}
      <div className="p-4 border-t border-white/5 bg-black/10">
        <Logout />
      </div>
    </div>
  );
};

export default Left;