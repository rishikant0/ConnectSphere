import React, { useRef, useEffect, useState } from 'react';
import { useSocket } from '../context/SocketContext';
import { Trash2, Eraser, Pen, Download } from 'lucide-react';

const Whiteboard = ({ roomId }) => {
  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const socket = useSocket();
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#ffffff');
  const [lineWidth, setLineWidth] = useState(5);

  useEffect(() => {
    const canvas = canvasRef.current;
    canvas.width = window.innerWidth * 0.8;
    canvas.height = window.innerHeight * 0.6;

    const context = canvas.getContext('2d');
    context.lineCap = 'round';
    context.strokeStyle = color;
    context.lineWidth = lineWidth;
    contextRef.current = context;

    if (socket) {
      socket.on('whiteboard-draw', (data) => {
        const { x, y, type, color: drawColor, width } = data;
        context.strokeStyle = drawColor;
        context.lineWidth = width;
        if (type === 'start') {
          context.beginPath();
          context.moveTo(x, y);
        } else if (type === 'draw') {
          context.lineTo(x, y);
          context.stroke();
        }
      });

      socket.on('clear-board', () => {
        context.clearRect(0, 0, canvas.width, canvas.height);
      });
    }

    return () => {
      if (socket) {
        socket.off('whiteboard-draw');
        socket.off('clear-board');
      }
    };
  }, [socket]);

  useEffect(() => {
    if (contextRef.current) {
      contextRef.current.strokeStyle = color;
      contextRef.current.lineWidth = lineWidth;
    }
  }, [color, lineWidth]);

  const startDrawing = ({ nativeEvent }) => {
    const { offsetX, offsetY } = nativeEvent;
    contextRef.current.beginPath();
    contextRef.current.moveTo(offsetX, offsetY);
    setIsDrawing(true);
    socket.emit('whiteboard-draw', { roomId, data: { x: offsetX, y: offsetY, type: 'start', color, width: lineWidth } });
  };

  const draw = ({ nativeEvent }) => {
    if (!isDrawing) return;
    const { offsetX, offsetY } = nativeEvent;
    contextRef.current.lineTo(offsetX, offsetY);
    contextRef.current.stroke();
    socket.emit('whiteboard-draw', { roomId, data: { x: offsetX, y: offsetY, type: 'draw', color, width: lineWidth } });
  };

  const stopDrawing = () => {
    contextRef.current.closePath();
    setIsDrawing(false);
  };

  const clearBoard = () => {
    const canvas = canvasRef.current;
    contextRef.current.clearRect(0, 0, canvas.width, canvas.height);
    socket.emit('clear-board', roomId);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4 glass-morphism max-w-5xl mx-auto">
      <div className="flex items-center gap-4 p-2 bg-white/5 rounded-xl border border-white/10">
        <button onClick={() => setColor('#ffffff')} className={`p-2 rounded ${color === '#ffffff' ? 'bg-white/20' : ''}`}><Pen size={20} /></button>
        <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-8 h-8 bg-transparent border-none cursor-pointer" />
        <select value={lineWidth} onChange={(e) => setLineWidth(e.target.value)} className="bg-transparent text-sm outline-none">
          <option value="2">Thin</option>
          <option value="5">Medium</option>
          <option value="10">Thick</option>
        </select>
        <button onClick={() => setColor(null)} className="p-2 hover:bg-white/10 rounded"><Eraser size={20} /></button>
        <button onClick={clearBoard} className="p-2 hover:bg-red-500/20 text-red-400 rounded"><Trash2 size={20} /></button>
      </div>
      <canvas
        ref={canvasRef}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        className="bg-zinc-900 rounded-xl cursor-crosshair shadow-2xl border border-white/5"
      />
    </div>
  );
};

export default Whiteboard;
