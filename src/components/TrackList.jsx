import React from 'react';
import { useAudio } from '../context/AudioContext';

export function TrackList({ tracks: trackList }) {
  const { currentTrack, isPlaying, playTrack } = useAudio();

  return (
    <div className="tracklist">
      {trackList.map((track) => {
        const isActive = currentTrack?.id === track.id;
        const isActiveAndPlaying = isActive && isPlaying;

        return (
          <div
            key={track.id}
            className={`track-row${isActive ? ' active' : ''}`}
            onClick={() => playTrack(track)}
          >
            <span className="track-num">{track.trackNumber}</span>

            <div className="track-name-group">
              <div className="track-title">{track.title}</div>
              <div className="track-sub">kior</div>
            </div>

            <span className="track-duration">{track.duration}</span>

            <button
              className="track-play-btn"
              onClick={e => { e.stopPropagation(); playTrack(track); }}
              aria-label={isActiveAndPlaying ? 'Pause' : 'Play ' + track.title}
            >
              {isActiveAndPlaying ? (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style={{ transform: 'translateX(1px)' }}>
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
}
