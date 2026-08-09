class AudioSynthEngine {
  constructor() {
    this.ctx = null;
    this.analyser = null;
    this.masterGain = null;
    this.synthOscs = [];
    this.noiseNode = null;
    this.isPlaying = false;
    this.currentTrack = null;
    this.playbackTime = 0;
    this.duration = 161;
    this.timerInterval = null;
    this.onProgressCallback = null;
    this.onStateChangeCallback = null;
    this.volume = 0.8;
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setCallbacks(onProgress, onStateChange) {
    this.onProgressCallback = onProgress;
    this.onStateChangeCallback = onStateChange;
  }

  playTrack(track) {
    this.initContext();

    if (this.currentTrack?.id === track.id && this.isPlaying) {
      this.pause();
      return;
    }

    this.stopSynth();
    this.currentTrack = track;

    if (track.duration) {
      const parts = track.duration.split(':');
      this.duration = parseInt(parts[0]) * 60 + parseInt(parts[1]);
    }

    this.startSynth(track);
    this.isPlaying = true;
    this.startTimer();

    if (this.onStateChangeCallback) {
      this.onStateChangeCallback({ isPlaying: true, currentTrack: track });
    }
  }

  pause() {
    this.stopSynth();
    this.isPlaying = false;
    this.stopTimer();

    if (this.onStateChangeCallback) {
      this.onStateChangeCallback({ isPlaying: false, currentTrack: this.currentTrack });
    }
  }

  seek(seconds) {
    this.playbackTime = Math.max(0, Math.min(seconds, this.duration));
    if (this.onProgressCallback) {
      this.onProgressCallback(this.playbackTime, this.duration);
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  startTimer() {
    this.stopTimer();
    this.timerInterval = setInterval(() => {
      if (this.isPlaying) {
        this.playbackTime += 1;
        if (this.playbackTime >= this.duration) {
          this.playbackTime = 0;
          this.pause();
        }
        if (this.onProgressCallback) {
          this.onProgressCallback(this.playbackTime, this.duration);
        }
      }
    }, 1000);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  startSynth(track) {
    const baseFreq = 220;
    const chordOffsets = [0, 3, 7, 10, 14];
    this.synthOscs = [];

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(750, this.ctx.currentTime);

    chordOffsets.forEach((semitones, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      const noteFreq = baseFreq * Math.pow(2, semitones / 12);
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(noteFreq, this.ctx.currentTime);

      const gainVal = 0.12 / (idx + 1);
      gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(gainVal, this.ctx.currentTime + 1.2);

      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      this.synthOscs.push({ osc, gain });
    });

    filter.connect(this.masterGain);
  }

  stopSynth() {
    if (this.synthOscs.length > 0) {
      this.synthOscs.forEach(({ osc }) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch (e) {}
      });
      this.synthOscs = [];
    }
  }
}

export const audioEngine = new AudioSynthEngine();
