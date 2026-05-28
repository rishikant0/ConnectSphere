import React, { useEffect, useRef } from 'react';

const Video = ({ peer, userName }) => {
  const ref = useRef();

  useEffect(() => {
    peer.on('stream', (stream) => {
      ref.current.srcObject = stream;
    });
  }, [peer]);

  return (
    <div className="relative group rounded-xl overflow-hidden glass-card aspect-video">
      <video
        playsInline
        autoPlay
        ref={ref}
        className="w-full h-full object-cover"
      />
      <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-lg text-sm font-medium">
        {userName || 'Participant'}
      </div>
    </div>
  );
};

export default Video;
