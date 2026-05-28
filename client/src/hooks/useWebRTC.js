import { useEffect, useRef, useState } from 'react';
import Peer from 'simple-peer';
import { useSocket } from '../context/SocketContext';

const useWebRTC = (roomId, user) => {
  const socket = useSocket();
  const [peers, setPeers] = useState([]);
  const peersRef = useRef([]);
  const userStream = useRef();
  const [stream, setStream] = useState(null);

  useEffect(() => {
    if (!socket || !user) return;

    navigator.mediaDevices.getUserMedia({ video: true, audio: true }).then((currentStream) => {
      setStream(currentStream);
      userStream.current = currentStream;

      socket.emit('join-room', { roomId, userId: user._id, userName: user.name });

      socket.on('user-connected', ({ userId, userName, socketId }) => {
        const peer = createPeer(socketId, socket.id, currentStream);
        peersRef.current.push({
          peerId: socketId,
          peer,
          userName,
        });
        setPeers((prev) => [...prev, { peerId: socketId, peer, userName }]);
      });

      socket.on('offer', ({ from, offer }) => {
        const peer = addPeer(offer, from, currentStream);
        peersRef.current.push({
          peerId: from,
          peer,
        });
        // We don't have userName here yet, might need to send it with offer or fetch it
        setPeers((prev) => [...prev, { peerId: from, peer }]);
      });

      socket.on('answer', ({ from, answer }) => {
        const item = peersRef.current.find((p) => p.peerId === from);
        if (item) item.peer.signal(answer);
      });

      socket.on('ice-candidate', ({ from, candidate }) => {
        const item = peersRef.current.find((p) => p.peerId === from);
        if (item) item.peer.signal(candidate);
      });

      socket.on('user-disconnected', ({ socketId }) => {
        const peerObj = peersRef.current.find((p) => p.peerId === socketId);
        if (peerObj) peerObj.peer.destroy();
        const newPeers = peersRef.current.filter((p) => p.peerId !== socketId);
        peersRef.current = newPeers;
        setPeers(newPeers);
      });
    });

    return () => {
      if (userStream.current) {
        userStream.current.getTracks().forEach((track) => track.stop());
      }
      socket.off('user-connected');
      socket.off('offer');
      socket.off('answer');
      socket.off('ice-candidate');
      socket.off('user-disconnected');
    };
  }, [socket, roomId, user]);

  function createPeer(userToSignal, callerID, stream) {
    const peer = new Peer({
      initiator: true,
      trickle: false,
      stream,
    });

    peer.on('signal', (signal) => {
      socket.emit('offer', { to: userToSignal, from: callerID, offer: signal });
    });

    return peer;
  }

  function addPeer(incomingSignal, callerID, stream) {
    const peer = new Peer({
      initiator: false,
      trickle: false,
      stream,
    });

    peer.on('signal', (signal) => {
      socket.emit('answer', { to: callerID, from: socket.id, answer: signal });
    });

    peer.signal(incomingSignal);

    return peer;
  }

  return { peers, stream };
};

export default useWebRTC;
