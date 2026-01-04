# 🎙️ VoxOrder: Smart Voice-Enabled Admin Alert System

VoxOrder is a production-ready, real-time MERN stack application that leverages the **Web Speech API** and **Socket.io** to provide a hands-free ordering experience and immediate voice-based admin notifications.

## 🚀 Key Features
- **Smart Voice Ordering**: Place orders using natural language STT (Speech-to-Text).
- **Multilingual Admin Alerts**: New orders are broadcast in real-time and announced via TTS (Text-to-Speech) in **English**, **Hindi**, or **Marathi**.
- **Real-Time Dashboards**: Instant UI updates across all connected clients using Socket.io rooms.
- **Glassmorphic UI**: High-end, dark-themed design built with **Tailwind CSS v4** and **Framer Motion**.
- **Role-Based Security**: Protected routes and socket connections for Admins and Users.

## 🛠️ Tech Stack
- **Frontend**: React 19, Vite, Socket.io-client, Framer Motion, Tailwind CSS v4.
- **Backend**: Node.js, Express, Socket.io, JWT.
- **Database**: MongoDB (Mongoose).
- **Browser APIs**: Web Speech API (Recognition & Synthesis).

## 📦 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- MongoDB (Running locally or on Atlas)

### 2. Installation
```bash
# Clone the repository
git clone <your-repo-link>

# Setup Backend
cd project-3/backend
npm install
# Create .env based on example below
npm run dev

# Setup Frontend
cd project-3/frontend
npm install
npm run dev
```

### 3. Environment Variables (`.env`)
**Backend:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/voxorder
JWT_SECRET=your_super_secret_key
CLIENT_URL=http://localhost:5173
```

## 🎙️ Interview Explanation (Short & Punchy)
> "I built VoxOrder to solve the friction in high-volume environments like kitchens or warehouses. It combines the Web Speech API for hands-free interaction with Socket.io for real-time broadcasts. The system doesn't just show updates; it uses localized TTS to announce them, ensuring admins never miss a critical event even when working in the background."

## 📈 Future Extensions
1. **OpenAI Integration**: Use LLMs (GPT-4o) for advanced intent detection instead of simple keyword matching.
2. **Push Notifications**: Integrate Firebase Cloud Messaging for mobile alerts when the browser is closed.
3. **Voice Biometrics**: Use voice signatures for identity verification during high-value orders.

---
Built by [Your Name] | REC-Grade Portfolio Project 2026.
