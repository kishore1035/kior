import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AudioProvider } from './context/AudioContext';

import { Navbar } from './components/Navbar';
import { MusicPlayer } from './components/MusicPlayer';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';

import Home from './pages/Home';
import Music from './pages/Music';
import Story from './pages/Story';
import Chapters from './pages/Chapters';
import Visuals from './pages/Visuals';
import Connect from './pages/Connect';

export function App() {
  return (
    <AudioProvider>
      <Router>
        <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
          <CustomCursor />
          <Navbar />

          <div style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/music" element={<Music />} />
              <Route path="/story" element={<Story />} />
              <Route path="/chapters" element={<Chapters />} />
              <Route path="/visuals" element={<Visuals />} />
              <Route path="/connect" element={<Connect />} />
            </Routes>
          </div>

          <MusicPlayer />
          <Footer />
        </div>
      </Router>
    </AudioProvider>
  );
}

export default App;
