import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Video, Shield, Share2, MessageSquare, Zap, Users } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white overflow-hidden">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <Video className="text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight">ConnectSphere</span>
        </div>
        <div className="flex items-center gap-8">
          <Link to="/login" className="text-sm font-medium hover:text-indigo-400 transition-colors">Sign In</Link>
          <Link to="/register" className="bg-indigo-600 px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/20">
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative pt-20 pb-32 px-8 max-w-7xl mx-auto text-center">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-indigo-500/10 via-transparent to-transparent -z-10 blur-3xl opacity-50" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white via-white to-indigo-400 bg-clip-text text-transparent">
            Secure, reliable video <br /> conferences for everyone.
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            ConnectSphere provides a premium video conferencing experience with real-time chat, screen sharing, and collaborative tools.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="w-full sm:w-auto bg-indigo-600 px-8 py-4 rounded-2xl text-lg font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-500/25 flex items-center justify-center gap-2">
              Start a Meeting <Zap size={20} />
            </Link>
            <button className="w-full sm:w-auto px-8 py-4 rounded-2xl text-lg font-bold border border-white/10 bg-white/5 hover:bg-white/10 transition-all">
              Watch Demo
            </button>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-32">
          {[
            { icon: <Shield className="text-indigo-400" />, title: "Enterprise Security", desc: "End-to-end encryption and advanced security features." },
            { icon: <Users className="text-purple-400" />, title: "Multi-user Rooms", desc: "Host large meetings with seamless performance." },
            { icon: <Share2 className="text-rose-400" />, title: "Screen Sharing", desc: "Collaborate in real-time with high-quality screen sharing." },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 text-left hover:bg-white/[0.08] transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
