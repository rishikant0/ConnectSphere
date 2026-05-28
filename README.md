<<<<<<< HEAD
# ConnectSphere - Premium Video Conferencing Platform

ConnectSphere is a full-stack real-time communication application built with the MERN stack, Socket.io, and WebRTC. It provides a seamless experience for video calls, chat, and collaboration.

## 🚀 Features

- **Authentication**: Secure JWT-based registration and login with password hashing.
- **Real-Time Video**: High-quality video conferencing using WebRTC and Socket.io.
- **Interactive Chat**: In-meeting group chat with typing indicators and timestamps.
- **Collaborative Whiteboard**: Real-time shared canvas for drawing and brainstorming.
- **Screen Sharing**: Easily share your screen with other participants.
- **Responsive UI**: Modern dark-themed design with glassmorphism, optimized for all devices.
- **Security**: Implementation of Helmet, CORS, and rate limiting for robust protection.

## 🛠️ Tech Stack

- **Frontend**: React.js, Vite, Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, Socket.io.
- **Real-time**: WebRTC (Simple-Peer), Socket.io.
- **Security**: JWT, bcryptjs, Helmet, Express-rate-limit.

## 📁 Project Structure

```text
ConnectSphere/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Application pages (Landing, Room, etc.)
│   │   ├── hooks/          # Custom hooks (WebRTC logic)
│   │   ├── context/        # State management (Auth, Socket)
│   │   └── App.jsx         # Main routing
├── server/                 # Node.js backend
│   ├── controllers/        # Route controllers
│   ├── routes/             # API routes
│   ├── models/             # MongoDB schemas
│   ├── sockets/            # Socket.io event handling
│   └── server.js           # Entry point
```

## 🏁 Getting Started

### Prerequisites

- Node.js (v16+)
- MongoDB (Local or Atlas)

### Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/connectsphere.git
   cd connectsphere
   ```

2. **Backend Setup**:
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_secret_key
   CLIENT_URL=http://localhost:5173
   ```

3. **Frontend Setup**:
   ```bash
   cd ../client
   npm install
   ```

### Running Locally

1. **Start the backend server**:
   ```bash
   cd server
   npm run server
   ```

2. **Start the frontend development server**:
   ```bash
   cd client
   npm run dev
   ```

## 🚢 Deployment Guide

### Frontend (Vercel)
1. Push the code to GitHub.
2. Connect your repository to Vercel.
3. Set the Root Directory to `client`.
4. Add Environment Variables (`VITE_API_URL`).
5. Deploy.

### Backend (Render)
1. Connect your repository to Render.
2. Select "Web Service".
3. Set the Root Directory to `server`.
4. Build Command: `npm install`.
5. Start Command: `node server.js`.
6. Add Environment Variables (`MONGO_URI`, `JWT_SECRET`, etc.).

## 📝 API Documentation

### Auth
- `POST /api/auth/register`: Register a new user.
- `POST /api/auth/login`: Login and get JWT token.
- `GET /api/auth/profile`: Get current user profile (Protected).

### Rooms
- `POST /api/rooms/create`: Create a new meeting room.
- `GET /api/rooms/:id`: Get room details.

## 🛡️ Security Practices
- JWT stored in LocalStorage (or Cookies for production).
- Password hashing using bcryptjs.
- Rate limiting to prevent brute force attacks.
- Input sanitization and Helmet middleware.

## 📄 License
This project is licensed under the MIT License.

## 🛠️ Troubleshooting 500 Errors

If you encounter a `500 Internal Server Error`, it means something went wrong on the server side. Here is how to debug it:

1. **Check the Network Tab**: Open DevTools (F12) > Network. Click on the failed request. Check the **Response** tab. In development mode, the server will return the error message and a stack trace.
2. **Check Server Logs**: Look at the terminal where the backend server is running. Request logs and errors will be printed there (powered by `morgan`).
3. **Environment Check**: Ensure your `.env` file is correctly configured and MongoDB is running.
4. **Common Causes**:
   - Database connection failure.
   - Missing environment variables.
   - Unhandled exceptions in controller logic (though `asyncHandler` now catches most).
=======
"# ChatApp" 
creating a fexible app for conversation where communication could be through text.
an AI
>>>>>>> b6e2d5d3b2bad087729380fc86c0ddff893785fe
"# ConnectSphere" 
