class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
    } catch (e) {
      // Ignora bloqueos de autoplay en navegadores móviles
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freq, endFreq, duration, type = "sine", volume = 0.15) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {}
  }

  playTurn() {
    this.playTone(220, 310, 0.06, "triangle", 0.06);
  }

  playEat(combo = 1) {
    const base = 440 + Math.min(combo, 20) * 30;
    this.playTone(base, base * 1.5, 0.16, "sine", 0.18);
  }

  playPowerUp() {
    [587.33, 880, 1174.66].forEach((note, i) => {
      setTimeout(() => this.playTone(note, note * 1.15, 0.16, "sine", 0.15), i * 55);
    });
  }

  playLevelUp() {
    [523.25, 659.25, 783.99, 1046.5].forEach((note, i) => {
      setTimeout(() => this.playTone(note, note * 1.05, 0.22, "triangle", 0.16), i * 90);
    });
  }

  playCrash() {
    this.playTone(180, 42, 0.45, "sawtooth", 0.25);
  }
}

const sfx = new SoundFX();
