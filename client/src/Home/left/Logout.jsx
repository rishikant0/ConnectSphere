import React, { useState } from "react";
import { RiLogoutBoxLine } from "react-icons/ri";
import axios from "axios";
import Cookies from "js-cookie";
import toast from "react-hot-toast";

export default function Logout() {
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:3001/user/logout",
        {},
        { withCredentials: true }
      );
      if (res.data) {
        localStorage.removeItem("authUser");
        Cookies.remove("token");
        toast.success("Logged out successfully");
        window.location.reload();
      }
    } catch (error) {
      console.error("Error logging out:", error);
      toast.error("Error logging out");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <button
        onClick={handleLogout}
        disabled={loading}
        className="w-full flex items-center justify-center gap-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold py-3 px-4 rounded-2xl border border-red-500/20 transition-all duration-200 group"
      >
        {loading ? (
          <span className="loading loading-spinner loading-sm"></span>
        ) : (
          <>
            <RiLogoutBoxLine className="text-xl group-hover:-translate-x-1 transition-transform duration-200" />
            <span>Logout</span>
          </>
        )}
      </button>
    </div>
  );
}
