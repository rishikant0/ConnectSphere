# ConnectSphere -  Real-Time Communication Platform

ConnectSphere is a modern full-stack real-time communication platform built using the MERN stack, Socket.io, and WebRTC. It provides seamless video conferencing, real-time chat, collaborative whiteboard functionality, and secure communication features with a premium modern UI.

---

# 🚀 Features

## 🔐 Authentication & Security

* JWT-based Authentication
* Secure Login & Registration
* Password Hashing using bcryptjs
* Protected Routes
* Rate Limiting
* Helmet Security Middleware
* Secure API Architecture

---

## 🎥 Real-Time Video Conferencing

* Multi-user video conferencing
* WebRTC peer-to-peer communication
* Camera ON/OFF
* Microphone ON/OFF
* Screen sharing
* Responsive video grid
* Real-time participant management

---

## 💬 Real-Time Chat

* Group messaging
* Typing indicators
* Real-time communication using Socket.io
* Meeting-based chat rooms

---

## 🎨 Collaborative Whiteboard

* Real-time collaborative drawing
* Shared whiteboard canvas
* Live synchronization between participants

---

## 📁 File Sharing

* Upload and share files during meetings
* Secure backend file handling
* Multer integration

---

## 🌐 Modern UI/UX

* Dark futuristic UI
* Glassmorphism effects
* Fully responsive design
* Smooth animations using Framer Motion
* Interactive meeting dashboard

---

# 🛠️ Tech Stack

## Frontend

* React.js
* Vite
* Tailwind CSS
* Framer Motion
* Lucide React Icons
* Socket.io Client

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* Socket.io
* JWT Authentication
* Multer

## Real-Time Technologies

* WebRTC
* Socket.io

---

# 📁 Project Structure

```bash
ConnectSphere/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── services/
│   │   ├── socket/
│   │   └── App.jsx
│
├── server/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── models/
│   ├── sockets/
│   ├── uploads/
│   ├── config/
│   └── server.js
```

---

# ⚙️ Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/connectsphere.git
cd connectsphere
```

---

# 🔧 Backend Setup

```bash
cd server
npm install
```

Create `.env` file inside `server/`

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Start backend server:

```bash
npm start
```

---

# 💻 Frontend Setup

```bash
cd client
npm install
```

Create `.env` file inside `client/`

```env
VITE_API_URL=http://localhost:5000
```

Start frontend server:

```bash
npm run dev
```

---

# 🔌 Socket Events

```js
join-room
user-connected
user-disconnected
offer
answer
ice-candidate
chat-message
typing
screen-share-start
screen-share-stop
whiteboard-draw
file-share
```

---

# 📡 API Endpoints

## Authentication

### Register User

```http
POST /api/auth/register
```

### Login User

```http
POST /api/auth/login
```

### Get User Profile

```http
GET /api/auth/profile
```

---

## Meeting Rooms

### Create Room

```http
POST /api/rooms/create
```

### Get Room Details

```http
GET /api/rooms/:id
```

---

# 🔒 Security Features

* JWT Authentication
* Password Hashing
* CORS Protection
* Helmet Middleware
* Rate Limiting
* Secure REST APIs
* Environment Variable Protection

---

# 🚢 Deployment

## Frontend Deployment

Deploy frontend on:

* Vercel
* Netlify

## Backend Deployment

Deploy backend on:

* Render
* Railway

## Database

* MongoDB Atlas

---

# 📸 Future Improvements

* Meeting Recording
* AI Captions
* Virtual Backgrounds
* Meeting Scheduling
* Notifications
* Live Streaming
* AI Noise Cancellation

---

# 👨‍💻 Developer

## Rishikant Kumar

Software Developer | MERN Stack Developer | DevOps Engineer

### Connect With Me

* GitHub: https://github.com/rishikant0
* LinkedIn: https://linkedin.com/in/rishikant-kumar-aa7bb3314
* LeetCode: https://leetcode.com/u/kumarrishikant660

---

# 📄 License

This project is licensed under the MIT License.

---

# ⭐ Support

If you like this project:

* Give it a ⭐ on GitHub
* Share it with others
* Fork and contribute

---

# 🔥 ConnectSphere

Building secure, scalable, and real-time communication experiences using MERN, WebRTC, and modern cloud technologies.
