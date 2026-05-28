import Room from "../models/room.models.js";

export const createRoom = async (req, res) => {
    try {
        const { roomId } = req.body;
        const userId = req.user._id;

        if (!roomId) {
            return res.status(400).json({ error: "Room ID is required" });
        }

        const existingRoom = await Room.findOne({ roomId });
        if (existingRoom) {
            return res.status(400).json({ error: "Room already exists" });
        }

        const newRoom = new Room({
            roomId,
            createdBy: userId,
            participants: [userId]
        });

        await newRoom.save();
        res.status(201).json(newRoom);
    } catch (error) {
        console.error("Error in createRoom: ", error.message);
        res.status(500).json({ error: "Internal server error" });
    }
};

export const getRoom = async (req, res) => {
    try {
        const { id } = req.params;
        const room = await Room.findOne({ roomId: id }).populate("participants", "name email avatar");
        
        if (!room) {
            return res.status(404).json({ error: "Room not found" });
        }

        res.status(200).json(room);
    } catch (error) {
        console.error("Error in getRoom: ", error.message);
        res.status(500).json({ error: "Internal server error" });
    }
};

export const joinRoom = async (req, res) => {
    try {
        const { roomId } = req.body;
        const userId = req.user._id;

        const room = await Room.findOne({ roomId });
        if (!room) {
            return res.status(404).json({ error: "Room not found" });
        }

        if (!room.participants.includes(userId)) {
            room.participants.push(userId);
            await room.save();
        }

        res.status(200).json({ message: "Joined room successfully", room });
    } catch (error) {
        console.error("Error in joinRoom: ", error.message);
        res.status(500).json({ error: "Internal server error" });
    }
};

export const getUserRooms = async (req, res) => {
    try {
        const userId = req.user._id;
        const rooms = await Room.find({ participants: userId })
            .populate("createdBy", "name avatar")
            .sort({ createdAt: -1 });
        res.status(200).json(rooms);
    } catch (error) {
        console.error("Error in getUserRooms: ", error.message);
        res.status(500).json({ error: "Internal server error" });
    }
};
