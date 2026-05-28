import React from 'react';
import { useSelector } from 'react-redux';
import { User, Mail, Calendar, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const ProfilePage = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-slate-950 p-8 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full glass-panel p-10 rounded-[2.5rem] border border-white/10 text-center"
      >
        <div className="relative inline-block mb-6">
          <img 
            src={user?.avatar} 
            alt="Profile" 
            className="w-32 h-32 rounded-full border-4 border-indigo-600/30 p-1"
          />
          <div className="absolute bottom-1 right-1 w-6 h-6 bg-green-500 border-4 border-slate-900 rounded-full"></div>
        </div>

        <h1 className="text-3xl font-bold mb-2">{user?.name}</h1>
        <p className="text-slate-400 mb-8">Premium Member</p>

        <div className="space-y-4 text-left">
          <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl">
            <Mail size={20} className="text-indigo-400" />
            <div>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Email Address</p>
              <p className="text-sm">{user?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl">
            <ShieldCheck size={20} className="text-indigo-400" />
            <div>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Account Status</p>
              <p className="text-sm">Verified & Secure</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl">
            <Calendar size={20} className="text-indigo-400" />
            <div>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Member Since</p>
              <p className="text-sm">May 2026</p>
            </div>
          </div>
        </div>

        <button className="w-full mt-10 py-4 bg-indigo-600 hover:bg-indigo-700 rounded-2xl font-bold transition-all">
          Edit Profile
        </button>
      </motion.div>
    </div>
  );
};

export default ProfilePage;
