import Room from '../models/Room.js';
import asyncHandler from '../middleware/asyncHandler.js';

// @desc    Create a new room
// @route   POST /api/rooms/create
// @access  Private
export const createRoom = asyncHandler(async (req, res) => {
  const { roomId } = req.body;

  const room = await Room.create({
    roomId,
    createdBy: req.user._id,
    participants: [req.user._id],
  });

  res.status(201).json(room);
});

// @desc    Get room by ID
// @route   GET /api/rooms/:id
// @access  Private
export const getRoomById = asyncHandler(async (req, res) => {
  const room = await Room.findOne({ roomId: req.params.id });

  if (room) {
    res.json(room);
  } else {
    res.status(404).json({ message: 'Room not found' });
  }
});
