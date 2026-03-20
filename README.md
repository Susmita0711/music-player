
# 🎵 Modern Music Player

A sleek, modern music streaming application built with React, TypeScript, and Vite. Features a beautiful glass-morphism UI, mood-based music discovery, and comprehensive playback controls.

![Spotify Clone Redesign](https://www.figma.com/design/Xw6eU30bDiFtJZ4BTpjn6F/Spotify-Clone-Redesign)

## ✨ Features

- **🎨 Modern UI**: Glass-morphism design with smooth animations and particle effects
- **🎵 Full Player Controls**: Play/pause, volume control, progress tracking, and queue management
- **🏠 Multiple Views**: Home dashboard, Library, Search, and Now Playing screens
- **🎭 Mood-Based Discovery**: Filter music by energy levels and mood categories
- **📱 Responsive Design**: Optimized for desktop and mobile devices
- **⌨️ Keyboard Shortcuts**: Full keyboard navigation support
- **🎛️ Mini Player**: Compact player controls that stay visible while browsing
- **🔄 Queue Management**: Add, remove, and reorder songs in your queue

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + PostCSS
- **UI Components**: Radix UI + Material UI Icons
- **Animations**: Motion (Framer Motion)
- **Routing**: React Router
- **State Management**: React Context

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Susmita0711/music-player.git
cd music-player
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── app/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # Base UI components (Radix UI)
│   │   ├── BackgroundParticles.tsx
│   │   ├── FloatingDock.tsx
│   │   ├── GlassCard.tsx
│   │   ├── MiniPlayer.tsx
│   │   ├── MoodDial.tsx
│   │   ├── QueuePanel.tsx
│   │   ├── WaveformVisualizer.tsx
│   │   └── ...
│   ├── context/            # React contexts
│   │   └── PlayerContext.tsx
│   ├── data/               # Mock data and types
│   │   └── mockData.ts
│   ├── hooks/              # Custom React hooks
│   │   └── useKeyboardShortcuts.ts
│   ├── pages/              # Page components
│   │   ├── Home.tsx
│   │   ├── Library.tsx
│   │   ├── NowPlaying.tsx
│   │   └── Search.tsx
│   ├── routes.tsx          # App routing configuration
│   └── App.tsx
├── styles/                 # Global styles and themes
│   ├── fonts.css
│   ├── index.css
│   ├── tailwind.css
│   └── theme.css
└── main.tsx               # App entry point
```

## 🎹 Keyboard Shortcuts

- `Space`: Play/Pause
- `→`: Next track
- `←`: Previous track
- `↑`: Volume up
- `↓`: Volume down
- `M`: Mute/Unmute
- `F`: Toggle fullscreen
- `?`: Show help

## 🎨 Design System

The app follows a modern design system with:
- **Glass-morphism effects** for cards and panels
- **Dynamic color theming** based on album art
- **Smooth animations** and transitions
- **Accessible UI components** with proper ARIA labels
- **Responsive grid layouts** that adapt to screen size

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is for educational purposes. The original design is from Figma community.

## 🙏 Acknowledgments

- Original design by [Figma Community](https://www.figma.com/design/Xw6eU30bDiFtJZ4BTpjn6F/Spotify-Clone-Redesign)
- Icons from [Lucide React](https://lucide.dev/) and [Material UI Icons](https://mui.com/material-ui/material-icons/)
- UI components from [Radix UI](https://www.radix-ui.com/)
- Images from [Unsplash](https://unsplash.com/)
  