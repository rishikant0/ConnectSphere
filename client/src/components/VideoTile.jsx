import React, { useEffect, useRef } from 'react';

const VideoTile = ({ peer, name, isLocal }) => {
  const videoRef = useRef();

  useEffect(() => {
    if (isLocal) {
        videoRef.current.srcObject = peer;
    } else {
        peer.on("stream", (stream) => {
            videoRef.current.srcObject = stream;
        });
    }
  }, [peer, isLocal]);

  return (
    <div className="video-container group">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted={isLocal}
        className="w-full h-full object-cover"
      />
      <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-lg text-sm font-medium border border-white/10">
        {name || (isLocal ? "You" : "Participant")}
      </div>
    </div>
  );
};

export default VideoTile;
