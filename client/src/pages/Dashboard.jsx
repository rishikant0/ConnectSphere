import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Plus, Video, Calendar, Clock, LogOut, User as UserIcon, Settings,
  Trash2, Copy, Check, ExternalLink, Mail, ShieldCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { v4 as uuidv4 } from 'uuid';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [roomCode, setRoomCode] = useState('');
  const [activeTab, setActiveTab] = useState('new');

  // Load and persist scheduled meetings
  const [scheduledMeetings, setScheduledMeetings] = useState(() => {
    try {
      const stored = localStorage.getItem('scheduledMeetings');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Load and persist meeting history
  const [meetingHistory, setMeetingHistory] = useState(() => {
    try {
      const stored = localStorage.getItem('meetingHistory');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Schedule form state
  const [scheduleTitle, setScheduleTitle] = useState('');
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');
  const [scheduleDuration, setScheduleDuration] = useState('30 mins');
  const [scheduleDesc, setScheduleDesc] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const addToHistory = (topic, roomId, duration = 'Ongoing') => {
    try {
      const storedHistory = localStorage.getItem('meetingHistory');
      const history = storedHistory ? JSON.parse(storedHistory) : [];
      const newEntry = {
        topic,
        roomId,
        date: new Date().toLocaleString(),
        duration,
        timestamp: Date.now()
      };
      const updatedHistory = [newEntry, ...history].slice(0, 50);
      setMeetingHistory(updatedHistory);
      localStorage.setItem('meetingHistory', JSON.stringify(updatedHistory));
    } catch (err) {
      console.error('Failed to save meeting history', err);
    }
  };

  const createMeeting = async () => {
    const roomId = uuidv4();
    try {
      await axios.post('/api/rooms/create', { roomId }, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      addToHistory('Quick Host Meeting', roomId);
      navigate(`/room/${roomId}`);
    } catch (err) {
      toast.error('Failed to create meeting');
    }
  };

  const joinMeeting = () => {
    let cleanCode = roomCode.trim();
    if (!cleanCode) {
      toast.error('Please enter a room code');
      return;
    }

    // Extract the room ID if a full URL is pasted
    if (cleanCode.includes('/room/')) {
      const parts = cleanCode.split('/room/');
      if (parts.length > 1) {
        cleanCode = parts[1].split('?')[0].split('#')[0].trim();
      }
    }

    if (cleanCode) {
      addToHistory('Joined Meeting', cleanCode);
      navigate(`/room/${cleanCode}`);
    } else {
      toast.error('Please enter a valid room code or link');
    }
  };

  const handleScheduleMeeting = (e) => {
    e.preventDefault();
    if (!scheduleTitle.trim()) {
      toast.error('Please enter a meeting title');
      return;
    }
    if (!scheduleDate || !scheduleTime) {
      toast.error('Please select date and time');
      return;
    }

    const roomId = uuidv4();
    const newMeeting = {
      id: roomId,
      title: scheduleTitle,
      date: scheduleDate,
      time: scheduleTime,
      duration: scheduleDuration,
      description: scheduleDesc,
      createdAt: new Date().toISOString()
    };

    const updated = [newMeeting, ...scheduledMeetings];
    setScheduledMeetings(updated);
    localStorage.setItem('scheduledMeetings', JSON.stringify(updated));

    // Clear form
    setScheduleTitle('');
    setScheduleDate('');
    setScheduleTime('');
    setScheduleDuration('30 mins');
    setScheduleDesc('');

    toast.success('Meeting scheduled successfully!');
  };

  const handleDeleteScheduled = (id) => {
    const updated = scheduledMeetings.filter(m => m.id !== id);
    setScheduledMeetings(updated);
    localStorage.setItem('scheduledMeetings', JSON.stringify(updated));
    toast.success('Scheduled meeting cancelled');
  };

  const handleCopyLink = (roomId) => {
    const link = `${window.location.origin}/room/${roomId}`;
    navigator.clipboard.writeText(link);
    setCopiedId(roomId);
    toast.success('Invite link copied to clipboard!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleStartScheduled = async (meeting) => {
    try {
      await axios.post('/api/rooms/create', { roomId: meeting.id }, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      addToHistory(meeting.title, meeting.id, meeting.duration);
      navigate(`/room/${meeting.id}`);
    } catch (err) {
      // If room already exists, just navigate
      addToHistory(meeting.title, meeting.id, meeting.duration);
      navigate(`/room/${meeting.id}`);
    }
  };

  const clearHistory = () => {
    if (window.confirm('Are you sure you want to clear your meeting history?')) {
      setMeetingHistory([]);
      localStorage.removeItem('meetingHistory');
      toast.success('Meeting history cleared');
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex">
      {/* Sidebar */}
      <aside className="w-20 md:w-64 border-r border-white/5 p-6 flex flex-col items-center md:items-stretch bg-black/20 backdrop-blur-xl">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <Video size={20} />
          </div>
          <span className="text-xl font-bold hidden md:block">ConnectSphere</span>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { icon: <Plus size={20} />, label: 'New Meeting', id: 'new' },
            { icon: <Calendar size={20} />, label: 'Schedule', id: 'schedule' },
            { icon: <Clock size={20} />, label: 'History', id: 'history' },
            { icon: <UserIcon size={20} />, label: 'Profile', id: 'profile' },
          ].map((item, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-colors cursor-pointer ${
                activeTab === item.id ? 'bg-indigo-600' : 'hover:bg-white/5'
              }`}
            >
              {item.icon}
              <span className="hidden md:block font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <button
          onClick={logout}
          className="flex items-center gap-4 p-4 rounded-2xl hover:bg-red-500/10 text-red-400 transition-colors mt-auto cursor-pointer"
        >
          <LogOut size={20} />
          <span className="hidden md:block font-medium">Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-bold">Hello, {user?.name}!</h1>
            <p className="text-gray-400 mt-1">Start or join a secure meeting effortlessly.</p>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              <p className="text-xs text-gray-500">{new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-lg font-bold">
              {user?.name?.[0]?.toUpperCase()}
            </div>
          </div>
        </header>

        {/* Tab Content Section */}
        {activeTab === 'new' && (
          <div>
            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl">
              {/* Quick Start Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card p-10 rounded-[2.5rem] flex flex-col justify-between"
              >
                <div>
                  <h2 className="text-2xl font-bold mb-4">Host a Meeting</h2>
                  <p className="text-gray-400 mb-8">Generate a unique meeting link and invite others to join instantly.</p>
                </div>
                <button
                  onClick={createMeeting}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-500/20 cursor-pointer"
                >
                  <Plus size={24} />
                  Start New Meeting
                </button>
              </motion.div>

              {/* Join Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card p-10 rounded-[2.5rem]"
              >
                <h2 className="text-2xl font-bold mb-4">Join a Meeting</h2>
                <p className="text-gray-400 mb-8">Enter the meeting code or link shared with you.</p>
                <div className="space-y-4">
                  <input
                    type="text"
                    value={roomCode}
                    onChange={(e) => setRoomCode(e.target.value)}
                    placeholder="Enter meeting code"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-lg focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                  <button
                    onClick={joinMeeting}
                    className="w-full bg-white/5 hover:bg-white/10 border border-white/10 py-5 rounded-2xl font-bold text-lg transition-all cursor-pointer"
                  >
                    Join Meeting
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Recent Meetings Table */}
            <div className="mt-16">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Recent Meetings</h2>
                {meetingHistory.length > 0 && (
                  <button 
                    onClick={() => setActiveTab('history')} 
                    className="text-sm text-indigo-400 hover:underline cursor-pointer"
                  >
                    View All History
                  </button>
                )}
              </div>
              <div className="glass-morphism overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-white/5 text-gray-400 text-sm">
                    <tr>
                      <th className="px-6 py-4 font-medium">Topic</th>
                      <th className="px-6 py-4 font-medium">Date</th>
                      <th className="px-6 py-4 font-medium">Room Code</th>
                      <th className="px-6 py-4 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {meetingHistory.length > 0 ? (
                      meetingHistory.slice(0, 3).map((meeting, index) => (
                        <tr key={index} className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-6 py-4 font-medium">{meeting.topic}</td>
                          <td className="px-6 py-4 text-gray-400 text-sm">{meeting.date}</td>
                          <td className="px-6 py-4 text-gray-400 font-mono text-xs">{meeting.roomId}</td>
                          <td className="px-6 py-4">
                            <button 
                              onClick={() => navigate(`/room/${meeting.roomId}`)} 
                              className="text-indigo-400 hover:underline cursor-pointer"
                            >
                              Rejoin
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-6 py-4 font-medium">Project Sync</td>
                        <td className="px-6 py-4 text-gray-400 text-sm">Yesterday, 2:30 PM</td>
                        <td className="px-6 py-4 text-gray-400 font-mono text-xs">d3b07384d113</td>
                        <td className="px-6 py-4">
                          <button className="text-indigo-400 hover:underline cursor-pointer">View Details</button>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'schedule' && (
          <div className="grid lg:grid-cols-5 gap-10 max-w-6xl">
            {/* Schedule Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8 rounded-[2rem] lg:col-span-2 flex flex-col justify-between border border-white/5 shadow-xl"
            >
              <form onSubmit={handleScheduleMeeting} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Schedule a Meeting</h2>
                  <p className="text-gray-400 text-sm">Set up a future room and share the link with participants.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Meeting Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Weekly Team Sync"
                      value={scheduleTitle}
                      onChange={(e) => setScheduleTitle(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-indigo-500 transition-colors text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Date</label>
                      <input
                        type="date"
                        required
                        value={scheduleDate}
                        onChange={(e) => setScheduleDate(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-indigo-500 transition-colors text-white scheme-dark"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Time</label>
                      <input
                        type="time"
                        required
                        value={scheduleTime}
                        onChange={(e) => setScheduleTime(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-indigo-500 transition-colors text-white scheme-dark"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Duration</label>
                    <select
                      value={scheduleDuration}
                      onChange={(e) => setScheduleDuration(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-indigo-500 transition-colors text-white"
                    >
                      <option value="15 mins" className="bg-slate-900 text-white">15 minutes</option>
                      <option value="30 mins" className="bg-slate-900 text-white">30 minutes</option>
                      <option value="45 mins" className="bg-slate-900 text-white">45 minutes</option>
                      <option value="1 hour" className="bg-slate-900 text-white">1 hour</option>
                      <option value="2 hours" className="bg-slate-900 text-white">2 hours</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Description (Optional)</label>
                    <textarea
                      placeholder="Agenda or notes for the meeting..."
                      rows={3}
                      value={scheduleDesc}
                      onChange={(e) => setScheduleDesc(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-indigo-500 transition-colors resize-none text-white font-sans"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 cursor-pointer text-white"
                >
                  <Calendar size={18} />
                  Schedule Meeting
                </button>
              </form>
            </motion.div>

            {/* Scheduled Meetings List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-3 space-y-6"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Upcoming Scheduled Meetings</h2>
                <span className="text-xs px-2.5 py-1 bg-indigo-600/20 text-indigo-400 rounded-full font-semibold border border-indigo-500/30">
                  {scheduledMeetings.length} Scheduled
                </span>
              </div>

              <div className="space-y-4 max-h-[550px] overflow-y-auto pr-2">
                {scheduledMeetings.length > 0 ? (
                  scheduledMeetings.map((meeting) => (
                    <div key={meeting.id} className="glass-card p-6 rounded-2xl border border-white/5 space-y-4 hover:border-white/10 transition-all relative overflow-hidden group">
                      <div className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                        <button 
                          onClick={() => handleDeleteScheduled(meeting.id)} 
                          title="Cancel Meeting"
                          className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-colors cursor-pointer"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-bold text-white pr-8">{meeting.title}</h3>
                        {meeting.description && (
                          <p className="text-gray-400 text-sm mt-1 line-clamp-2">{meeting.description}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-400 bg-white/2 rounded-xl p-3 border border-white/5">
                        <div>
                          <span className="text-xs text-gray-500 uppercase tracking-wider block font-medium mb-0.5">Date & Time</span>
                          <span className="text-white font-medium">{meeting.date} at {meeting.time}</span>
                        </div>
                        <div>
                          <span className="text-xs text-gray-500 uppercase tracking-wider block font-medium mb-0.5">Duration</span>
                          <span className="text-white font-medium">{meeting.duration}</span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-gray-300">
                            Code: {meeting.id.substring(0, 8)}...
                          </span>
                          <button
                            onClick={() => handleCopyLink(meeting.id)}
                            className="p-2 hover:bg-white/5 rounded-lg text-indigo-400 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
                            title="Copy Invite Link"
                          >
                            {copiedId === meeting.id ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                            <span>{copiedId === meeting.id ? 'Copied!' : 'Link'}</span>
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleStartScheduled(meeting)}
                            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-md shadow-indigo-600/10 text-white"
                          >
                            <ExternalLink size={14} />
                            Start Meeting
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="glass-card p-12 rounded-2xl text-center text-gray-400 flex flex-col items-center justify-center border border-white/5">
                    <Calendar size={48} className="text-indigo-400/40 mb-4" />
                    <h3 className="text-lg font-bold text-white mb-1">No meetings scheduled</h3>
                    <p className="text-sm max-w-xs">Use the scheduler form on the left to set up a new scheduled meeting.</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}

        {activeTab === 'history' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-6xl space-y-6"
          >
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">Meeting History</h2>
                <p className="text-gray-400 text-sm mt-1">Review the list of your past hostings and joined rooms.</p>
              </div>
              {meetingHistory.length > 0 && (
                <button 
                  onClick={clearHistory}
                  className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm font-semibold rounded-xl transition-all border border-red-500/20 flex items-center gap-2 cursor-pointer"
                >
                  <Trash2 size={16} />
                  Clear All History
                </button>
              )}
            </div>

            <div className="glass-morphism overflow-hidden border border-white/5">
              {meetingHistory.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-white/5 text-gray-400 text-sm">
                      <tr>
                        <th className="px-6 py-4 font-semibold">Topic</th>
                        <th className="px-6 py-4 font-semibold">Date & Time</th>
                        <th className="px-6 py-4 font-semibold">Room Code</th>
                        <th className="px-6 py-4 font-semibold">Duration</th>
                        <th className="px-6 py-4 font-semibold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {meetingHistory.map((meeting, index) => (
                        <tr key={index} className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-6 py-4 font-semibold text-white flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
                            {meeting.topic}
                          </td>
                          <td className="px-6 py-4 text-gray-300 text-sm">{meeting.date}</td>
                          <td className="px-6 py-4 text-indigo-400 font-mono text-xs">{meeting.roomId}</td>
                          <td className="px-6 py-4 text-gray-400 text-sm">{meeting.duration || 'Ongoing'}</td>
                          <td className="px-6 py-4 text-right">
                            <button 
                              onClick={() => navigate(`/room/${meeting.roomId}`)} 
                              className="px-4 py-2 bg-indigo-600/10 hover:bg-indigo-600/30 border border-indigo-500/20 text-indigo-400 rounded-xl text-xs font-bold transition-all cursor-pointer"
                            >
                              Rejoin Room
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-16 text-center text-gray-400 flex flex-col items-center justify-center">
                  <Clock size={48} className="text-indigo-400/40 mb-4" />
                  <h3 className="text-lg font-bold text-white mb-1">No meeting history yet</h3>
                  <p className="text-sm max-w-xs">Meetings you host or join in the future will automatically appear here.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {activeTab === 'profile' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto glass-card p-10 rounded-[2.5rem] border border-white/5 text-center relative overflow-hidden"
          >
            {/* Elegant Glowing background detail */}
            <div className="absolute -top-12 -left-12 w-32 h-32 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-purple-600/20 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative inline-block mb-6">
              <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-4xl font-bold text-white border-4 border-white/10 shadow-2xl">
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <div className="absolute bottom-1 right-1 w-6 h-6 bg-green-500 border-4 border-[#0f172a] rounded-full" title="Active"></div>
            </div>

            <h1 className="text-3xl font-extrabold text-white mb-1">{user?.name}</h1>
            <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-8">Premium Account</p>

            <div className="space-y-4 text-left">
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Email Address</p>
                  <p className="text-sm font-medium text-white">{user?.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Account Status</p>
                  <p className="text-sm font-medium text-white">Verified & Secure</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Member Since</p>
                  <p className="text-sm font-medium text-white">May 2026</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => toast.success('Profile editor is coming soon!')}
              className="w-full mt-8 py-4 bg-indigo-600 hover:bg-indigo-700 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-500/20 cursor-pointer text-white"
            >
              Edit Profile
            </button>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
