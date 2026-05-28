import React, { useState } from "react";
import { IoSearch } from "react-icons/io5";
import useConversation from "../../store/useConversation";
import useGetUsers from "../../hooks/useGetUsers";
import toast from "react-hot-toast";

const Search = () => {
  const [search, setSearch] = useState("");
  const { setSelectedConversation } = useConversation();
  const { users } = useGetUsers();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!search) return;
    if (search.length < 3) {
      return toast.error("Search term must be at least 3 characters long");
    }

    const conversation = users.find((c) =>
      c.name.toLowerCase().includes(search.toLowerCase())
    );

    if (conversation) {
      setSelectedConversation(conversation);
      setSearch("");
    } else {
      toast.error("No such user found!");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <div className="relative flex-1 group">
        <input
          type="text"
          placeholder="Search friends..."
          className="w-full bg-white/10 border border-white/10 rounded-2xl py-2.5 pl-4 pr-10 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all duration-300"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all duration-200"
        >
          <IoSearch className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};

export default Search;