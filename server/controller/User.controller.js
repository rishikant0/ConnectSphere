import User from "../models/user.models.js";
import Room from "../models/room.models.js";
import Message from "../models/message.models.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../JWT/generateTokens.js";

export const SignUp = async (req, res) => {
  try {
    let { name, email, password, confirmPassword, avatar } = req.body || {};

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    email = email.toLowerCase().trim();

    if (password !== confirmPassword) {
      return res.status(400).json({
        message: "Password and Confirm Password do not match"
      });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: passwordHash,
      avatar: avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
    });

    await newUser.save();
    const token = generateToken(newUser._id, res);

    res.status(201).json({
      message: "User created successfully",
      token,
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        avatar: newUser.avatar
      },
    });

  } catch (err) {
    console.error("CRITICAL ERROR IN SIGNUP:", err);
    res.status(500).json({ 
      message: "Internal Server Error", 
      error: err.message
    });
  }
};

export const Login = async (req, res) => {
  try {
    let { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and Password are required"
      });
    }

    email = email.toLowerCase().trim();

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password"
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({
        message: "Invalid email or password"
      });
    }
    const token = generateToken(user._id, res);

    res.status(200).json({
      token,
      message: "Login successful",
      user: { 
        name: user.name,
        email: user.email,
        _id: user._id,
        avatar: user.avatar
      }
    });

  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const Logout = async (req, res) => {
  try {
    res.clearCookie("token");
    res.status(200).json({ message: "User logged out successfully" });
  } catch (error) {
    console.error("Logout Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    console.error("Error in getProfile:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const loggedInUser = req.user._id;
    const allUsers = await User.find({ _id: { $ne: loggedInUser } }).select("-password");
    res.status(200).json(allUsers);
  } catch (error) {
    console.error("Error in getAllUsers controller:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const history = await Room.find({ participants: userId })
      .populate("createdBy", "name avatar")
      .sort({ createdAt: -1 })
      .limit(5);

    const files = await Message.find({ 
      $or: [
        { sender: userId },
        { roomId: { $in: history.map(r => r.roomId) } }
      ],
      fileUrl: { $exists: true, $ne: null }
    })
    .sort({ createdAt: -1 })
    .limit(8);

    const recentMessages = await Message.find({
      $or: [
        { sender: userId },
        { roomId: { $in: history.map(r => r.roomId) } }
      ]
    })
    .sort({ createdAt: -1 })
    .limit(5);

    res.status(200).json({
      history,
      files,
      recentMessages
    });
  } catch (error) {
    console.error("Error in getDashboardStats:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};