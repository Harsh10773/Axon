# AXON // Neural Communication Layer

AXON is a high-performance, real-time communication platform built on the principles of Clean Structuralism. This project implements a sophisticated three-pane layout designed for maximum productivity and structural clarity, moving away from decorative gradients in favor of refined matte palettes and precise typographic hierarchy.

## Technical Architecture

### Frontend
- **React 19 & Vite**: Leveraging the latest React features for a highly responsive user interface.
- **Tailwind CSS 4.0**: Utilizing a modern, utility-first styling approach with a custom design system centered on high-end productivity aesthetics.
- **Framer Motion**: Advanced layout animations, spring-based entrance effects, and real-time typing indicators.
- **Zustand**: Lightweight, scalable state management for handling global workspace context, user identity, and message history.
- **Socket.io Client**: Real-time event handling encapsulated in custom hooks for predictable side-effect management.

### Backend
- **Node.js & Express**: A robust RESTful API layer for user authentication, friend management, and historical data retrieval.
- **Socket.io Server**: Low-latency, bi-directional communication channel for instant messaging and typing notifications.
- **MongoDB & Mongoose**: Secure data persistence with optimized schemas for Users, Channels, and Direct Messages.

## Core Features
- **Three-Pane Layout**: Structural separation of Navigation (Workspace Selection), Sidebar (Channel/DM Index), and Main Stage (Active conversation).
- **Workspace Navigation**: Ability to toggle between isolated neural layers (workspaces) with independent channel sets.
- **Real-Time Synchronous Messaging**: Instant message delivery with spring physics and elastic entrance animations.
- **Direct Messaging & Friend System**: User-to-user synchronization with private room allocation and history persistence.
- **Deep Search**: Integrated message filtering within the active channel stage.
- **Video Call UI**: A Picture-in-Picture floating interface for integrated collaboration.
- **Structuralist Design System**: Optimized for dark modes (#1E1F22 sidebar, #111214 nav) and clean chat stages (#FFFFFF).

## Development Setup

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally on port 27017 or provide MONGODB_URI)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Harsh10773/Axon.git
   cd Axon
   ```

2. Install dependencies for both client and server:
   ```bash
   # Install client dependencies
   cd client && npm install
   
   # Install server dependencies
   cd ../server && npm install
   ```

3. Environment Configuration:
   Create a `.env` file in the `server` directory:
   ```env
   PORT=5001
   MONGODB_URI=mongodb://localhost:27017/axon
   ```

### Running the Application

In separate terminal instances:

```bash
# Start the Backend Server
cd server
npm run start

# Start the Frontend Client
cd client
npm run dev
```

The application will be accessible at http://localhost:5173 (or as specified by Vite).

## Deployment Notice
This platform is architected for scalability. Ensure that MongoDB instances and Socket servers are appropriately configured for production-grade throughput and security.
