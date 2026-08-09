import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { tracks } from '../data/tracks';

const AudioContext = createContext(null);

export function AudioProvider({ children }) {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying]       = useState(false);
  const [currentTime, setCurrentTime]   = useState(0);
  const [duration, setDuration]         = useState(0);
  const [volume, setVolume]             = useState(0.8);

  const audioRef = useRef(new Audio());

  const currentTrackRef = useRef(currentTrack);

  useEffect(() => {
    currentTrackRef.current = currentTrack;
  }, [currentTrack]);

  /* Wire up audio element listeners once */
  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = volume;

    const onTimeUpdate  = () => setCurrentTime(audio.currentTime);
    const onDuration    = () => setDuration(audio.duration || 0);
    const onEnded       = () => {
      const cur = currentTrackRef.current;
      const idx = tracks.findIndex(t => t.id === cur?.id);
      const nextIdx = (idx + 1) % tracks.length;
      const nextTrack = tracks[nextIdx];
      setCurrentTrack(nextTrack);
      setCurrentTime(0);
      setDuration(0);
      audio.src = nextTrack.audio;
      audio.load();
      audio.play().catch(() => {});
    };
    const onPlay        = () => setIsPlaying(true);
    const onPause       = () => setIsPlaying(false);

    audio.addEventListener('timeupdate',        onTimeUpdate);
    audio.addEventListener('loadedmetadata',    onDuration);
    audio.addEventListener('durationchange',    onDuration);
    audio.addEventListener('ended',             onEnded);
    audio.addEventListener('play',              onPlay);
    audio.addEventListener('pause',             onPause);

    return () => {
      audio.removeEventListener('timeupdate',     onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onDuration);
      audio.removeEventListener('durationchange', onDuration);
      audio.removeEventListener('ended',          onEnded);
      audio.removeEventListener('play',           onPlay);
      audio.removeEventListener('pause',          onPause);
      audio.pause();
    };
  }, []);

  const loadAndPlay = useCallback((track) => {
    const audio = audioRef.current;
    setCurrentTrack(track);
    setCurrentTime(0);
    setDuration(0);
    audio.src = track.audio;
    audio.load();
    audio.play().catch(() => {/* autoplay blocked — user must tap */});
  }, []);

  const playTrack = useCallback((track) => {
    const audio = audioRef.current;
    if (currentTrack?.id === track.id) {
      /* Same track — toggle */
      if (audio.paused) { audio.play(); } else { audio.pause(); }
      return;
    }
    loadAndPlay(track);
  }, [currentTrack, loadAndPlay]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!currentTrack) { loadAndPlay(tracks[0]); return; }
    if (audio.paused) { audio.play(); } else { audio.pause(); }
  }, [currentTrack, loadAndPlay]);

  const next = useCallback(() => {
    const idx = tracks.findIndex(t => t.id === currentTrack?.id);
    loadAndPlay(tracks[(idx + 1) % tracks.length]);
  }, [currentTrack, loadAndPlay]);

  const prev = useCallback(() => {
    const audio = audioRef.current;
    /* If more than 3 seconds in, restart current track */
    if (audio.currentTime > 3) { audio.currentTime = 0; return; }
    const idx = tracks.findIndex(t => t.id === currentTrack?.id);
    loadAndPlay(tracks[(idx - 1 + tracks.length) % tracks.length]);
  }, [currentTrack, loadAndPlay]);

  const seek = useCallback((seconds) => {
    const audio = audioRef.current;
    audio.currentTime = seconds;
    setCurrentTime(seconds);
  }, []);

  const changeVolume = useCallback((val) => {
    const v = Math.max(0, Math.min(1, val));
    audioRef.current.volume = v;
    setVolume(v);
  }, []);

  return (
    <AudioContext.Provider value={{
      currentTrack,
      isPlaying,
      currentTime,
      duration,
      volume,
      tracks,
      playTrack,
      togglePlay,
      handleNextTrack: next,
      handlePrevTrack: prev,
      seek,
      changeVolume,
    }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error('useAudio must be used inside AudioProvider');
  return ctx;
}
