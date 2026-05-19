# Project Proposal: LyriBotix – AI Mood Based Music Assistant

## 1. Project Overview
**LyriBotix** is an innovative, AI-powered music assistant that bridges the gap between human emotions and music discovery. In an era where music streaming platforms offer millions of tracks, users often struggle to find music that resonates with their current emotional state. LyriBotix solves this by providing a conversational AI interface that performs real-time sentiment analysis on user input to recommend personalized music tracks.

## 2. Problem Statement
Traditional music recommendation systems rely heavily on historical data (collaborative filtering) or static genres. However, these systems often fail to account for the **immediate emotional context** of the user. For instance, a user feeling "nostalgic" might not want their usual "top hits." There is a lack of a truly intuitive, conversational way to discover music based on how a user *feels* at any given moment.

## 3. Proposed Solution
LyriBotix offers a seamless, interactive experience:
- **Conversational AI**: A ChatGPT-like interface where users can express their feelings in natural language.
- **Sentimental Analysis**: An AI/ML engine that processes user messages to detect moods (Happy, Sad, Energetic, Chill, etc.).
- **Dynamic Recommendations**: Integration with music APIs (like Spotify) to provide real-time song suggestions based on the detected mood.
- **Integrated Player & Playlist**: Users can preview songs instantly and organize them into custom mood-based playlists.

## 4. Objectives
- To build a modern, responsive frontend using **React** and **TailwindCSS v4**.
- To implement a **Sentimental Analysis Engine** for accurate mood detection.
- To integrate **Spotify Web API** for real-time music metadata and previews.
- To provide a secure **Authentication System** for user-specific playlist persistence.
- To ensure a high-performance UI with smooth animations using **Framer Motion**.

## 5. Technical Stack
- **Frontend**: React.js (Vite), TailwindCSS v4, Framer Motion (Animations), Lucide React (Icons).
- **Backend (Proposed)**: Node.js (Express) or Python (FastAPI/Flask).
- **Database**: PostgreSQL or MongoDB for chat history and playlist storage.
- **AI/ML**: NLTK, TextBlob, or a pre-trained HuggingFace model for NLP.
- **APIs**: Spotify Web API.

## 6. Key Features
- **AI Chatbot**: Intelligent responses and mood tracking.
- **Floating Chat UI**: A non-intrusive chat window that allows simultaneous music browsing.
- **Modern Music Player**: Fixed bottom player with volume, progress, and playback controls.
- **Playlist Management**: Create, add, and remove songs from mood-specific collections.
- **Responsive Design**: Fully functional across Mobile, Tablet, and Desktop devices.
- **Glassmorphism Theme**: A sleek, dark, modern UI inspired by Spotify and ChatGPT.

## 7. Development Roadmap (Phases)
- **Phase 1**: Database Schema & Project Structure Setup.
- **Phase 2**: Backend API & ML Model Integration.
- **Phase 3**: Frontend UI/UX Development (Current Status: **COMPLETED**).
- **Phase 4**: API Integration & Feature Wiring (Frontend-Backend-Spotify).
- **Phase 5**: Testing, Bug Fixing, and Final Polish.

## 8. Conclusion & Future Scope
LyriBotix aims to redefine the music discovery experience by making it more human-centric. Future enhancements could include:
- **Voice-to-Mood**: Detecting mood from voice tone/pitch.
- **Social Sharing**: Sharing mood-based playlists with friends.
- **Advanced AI**: Learning user preferences over time for even more accurate suggestions.
