import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mic, MicOff, Video, VideoOff, PhoneOff, 
  MessageSquare, Users, Monitor, Shield, 
  Settings, Grid, Maximize, Paperclip, Edit3,
  X, Clock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import useWebRTC from '../hooks/useWebRTC';
import VideoComponent from '../components/Video';
import Chat from '../components/Chat';
import Whiteboard from '../components/Whiteboard';
import { toast } from 'react-hot-toast';

const MeetingRoom = () => {
  const { id: roomId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const socket = useSocket();
  const { peers, stream } = useWebRTC(roomId, user);

  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [showChat, setShowChat] = useState(false);
  const [showParticipants, setShowParticipants] = useState(false);
  const [showWhiteboard, setShowWhiteboard] = useState(false);
  const [screenSharing, setScreenSharing] = useState(false);

  const myVideoRef = useRef();

  useEffect(() => {
    if (stream && myVideoRef.current) {
      myVideoRef.current.srcObject = stream;
    }
  }, [stream]);

  const toggleMic = () => {
    if (stream) {
      const audioTrack = stream.getAudioTracks()[0];
      audioTrack.enabled = !audioTrack.enabled;
      setMicOn(audioTrack.enabled);
    }
  };

  const toggleVideo = () => {
    if (stream) {
      const videoTrack = stream.getVideoTracks()[0];
      videoTrack.enabled = !videoTrack.enabled;
      setVideoOn(videoTrack.enabled);
    }
  };

  const leaveMeeting = () => {
    if (window.confirm('Are you sure you want to leave the meeting?')) {
      navigate('/dashboard');
      window.location.reload(); // Hard reload to cleanup socket and media
    }
  };

  const startScreenShare = async () => {
    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({ cursor: true });
      // Logic to replace tracks in peers would go here
      // For now, just toggle state
      setScreenSharing(true);
      screenStream.getVideoTracks()[0].onended = () => {
        setScreenSharing(false);
      };
    } catch (err) {
      toast.error('Screen share cancelled');
    }
  };

  return (
    <div className="h-screen bg-[#0f172a] text-white flex flex-col overflow-hidden">
      {/* Top Bar */}
      <header className="px-6 py-4 flex justify-between items-center bg-black/20 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="px-3 py-1 bg-white/10 rounded-lg text-xs font-mono text-indigo-400">
            {roomId}
          </div>
          <h2 className="font-semibold hidden md:block">General Sync Meeting</h2>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-white/5 rounded-lg transition-colors"><Shield size={18} /></button>
          <button className="p-2 hover:bg-white/5 rounded-lg transition-colors"><Settings size={18} /></button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex relative overflow-hidden">
        {/* Video Grid */}
        <div className={`flex-1 p-6 flex flex-col items-center justify-center transition-all duration-500 ${showChat || showParticipants ? 'mr-80' : ''}`}>
          <div className="video-grid">
            {/* My Video */}
            <div className="relative group rounded-xl overflow-hidden glass-card aspect-video border-2 border-indigo-500/50">
              <video
                muted
                playsInline
                autoPlay
                ref={myVideoRef}
                className={`w-full h-full object-cover ${!videoOn ? 'opacity-0' : 'opacity-100'}`}
              />
              {!videoOn && (
                <div className="absolute inset-0 flex items-center justify-center bg-zinc-900">
                  <div className="w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center text-3xl font-bold">
                    {user?.name?.[0]}
                  </div>
                </div>
              )}
              <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-lg text-sm font-medium">
                You {micOn ? '' : '(Muted)'}
              </div>
            </div>

            {/* Remote Peers */}
            {peers.map((peerObj) => (
              <VideoComponent key={peerObj.peerId} peer={peerObj.peer} userName={peerObj.userName} />
            ))}
          </div>
        </div>

        {/* Sidebars (Chat / Participants) */}
        <AnimatePresence>
          {(showChat || showParticipants) && (
            <motion.aside
              initial={{ x: 320 }}
              animate={{ x: 0 }}
              exit={{ x: 320 }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-black/40 backdrop-blur-2xl border-l border-white/5 flex flex-col z-40"
            >
              <div className="p-4 flex justify-between items-center border-b border-white/5">
                <h3 className="font-bold">{showChat ? 'Chat' : 'Participants'}</h3>
                <button onClick={() => { setShowChat(false); setShowParticipants(false); }} className="p-1 hover:bg-white/10 rounded-full">
                  <X size={20} />
                </button>
              </div>
              {showChat && <Chat roomId={roomId} user={user} />}
              {showParticipants && (
                <div className="p-4 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center font-bold">Y</div>
                    <div>
                      <p className="text-sm font-medium">You (Host)</p>
                      <p className="text-xs text-gray-500">Organizer</p>
                    </div>
                  </div>
                  {peers.map((p, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold">
                        {p.userName?.[0] || 'P'}
                      </div>
                      <p className="text-sm font-medium">{p.userName || 'Participant'}</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.aside>
          )}
        </AnimatePresence>
      </main>

      {/* Control Bar */}
      <footer className="h-24 bg-black/40 backdrop-blur-xl border-t border-white/5 flex items-center justify-between px-8 relative z-50">
        <div className="hidden md:flex items-center gap-2 text-sm text-gray-400">
          <Clock size={16} />
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          <span className="mx-2">|</span>
          <span className="text-indigo-400 font-medium">{roomId}</span>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={toggleMic}
            className={`control-btn ${micOn ? 'control-btn-active' : 'control-btn-inactive'}`}
          >
            {micOn ? <Mic size={22} /> : <MicOff size={22} />}
          </button>
          <button 
            onClick={toggleVideo}
            className={`control-btn ${videoOn ? 'control-btn-active' : 'control-btn-inactive'}`}
          >
            {videoOn ? <Video size={22} /> : <VideoOff size={22} />}
          </button>
          
          <button 
            onClick={startScreenShare}
            className={`control-btn ${screenSharing ? 'bg-green-600' : 'bg-gray-700'} hover:opacity-80`}
          >
            <Monitor size={22} />
          </button>

          <button 
            onClick={() => setShowWhiteboard(!showWhiteboard)}
            className={`control-btn ${showWhiteboard ? 'bg-indigo-600' : 'bg-gray-700'} hover:opacity-80`}
          >
            <Edit3 size={22} />
          </button>

          <button 
            onClick={leaveMeeting}
            className="px-8 bg-red-600 hover:bg-red-700 rounded-full font-bold transition-all flex items-center gap-2"
          >
            <PhoneOff size={22} />
            <span className="hidden md:block">End Call</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => { setShowParticipants(!showParticipants); setShowChat(false); }}
            className={`p-3 rounded-xl transition-colors ${showParticipants ? 'bg-indigo-500/20 text-indigo-400' : 'hover:bg-white/5 text-gray-400'}`}
          >
            <Users size={22} />
          </button>
          <button 
            onClick={() => { setShowChat(!showChat); setShowParticipants(false); }}
            className={`p-3 rounded-xl transition-colors ${showChat ? 'bg-indigo-500/20 text-indigo-400' : 'hover:bg-white/5 text-gray-400'}`}
          >
            <MessageSquare size={22} />
          </button>
          <button className="p-3 hover:bg-white/5 rounded-xl text-gray-400 transition-colors">
            <Grid size={22} />
          </button>
        </div>
      </footer>

      {/* Whiteboard Modal */}
      <AnimatePresence>
        {showWhiteboard && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-12 bg-black/80 backdrop-blur-sm"
          >
            <div className="relative w-full max-w-6xl">
              <button 
                onClick={() => setShowWhiteboard(false)}
                className="absolute -top-12 right-0 text-white hover:text-red-400 transition-colors"
              >
                <X size={32} />
              </button>
              <Whiteboard roomId={roomId} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MeetingRoom;
