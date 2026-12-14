// Offline-first Audio & Indonesian Narration Engine (Web Audio API + Web Speech API)

class GameAudioEngine {
  private ctx: AudioContext | null = null;
  private musicTimer: number | null = null;
  private musicEnabled = true;
  private voiceEnabled = true;
  private masterVolume = 0.75;
  private musicStep = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock(): void {
    this.ensureContext();
  }

  configure(opts: { musicEnabled: boolean; voiceEnabled: boolean; volume: number }): void {
    this.musicEnabled = opts.musicEnabled;
    this.voiceEnabled = opts.voiceEnabled;
    this.masterVolume = Math.max(0, Math.min(1, opts.volume));
    if (!this.musicEnabled) {
      this.stopMusic();
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainPeak = 0.16,
    delay = 0,
    endFreq?: number
  ): void {
    const ctx = this.ensureContext();
    if (!ctx || this.masterVolume <= 0.01) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq && endFreq > 0) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    const peak = Math.max(0.001, gainPeak * this.masterVolume);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  startMusic(): void {
    if (!this.musicEnabled) return;
    this.ensureContext();
    if (this.musicTimer !== null) return;

    // Gentle cheerful C-major pentatonic marimba loop
    const melody = [
      523.25, // C5
      659.25, // E5
      783.99, // G5
      880.0, // A5
      783.99, // G5
      659.25, // E5
      587.33, // D5
      523.25, // C5
      587.33, // D5
      659.25, // E5
      783.99, // G5
      659.25, // E5
      523.25, // C5
      0,
      392.0, // G4
      523.25, // C5
    ];

    const bass = [261.63, 0, 329.63, 0, 293.66, 0, 261.63, 0];

    this.musicTimer = window.setInterval(() => {
      if (!this.musicEnabled || this.masterVolume <= 0.01) return;
      const idx = this.musicStep % melody.length;
      const note = melody[idx];
      if (note > 0) {
        this.playTone(note, 0.28, 'sine', 0.055, 0);
        this.playTone(note * 2, 0.14, 'triangle', 0.015, 0.01);
      }
      const bassNote = bass[idx % bass.length];
      if (bassNote > 0) {
        this.playTone(bassNote, 0.42, 'triangle', 0.035, 0);
      }
      this.musicStep++;
    }, 360);
  }

  stopMusic(): void {
    if (this.musicTimer !== null) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  playTap(): void {
    this.playTone(540, 0.08, 'sine', 0.14, 0, 760);
  }

  playPop(pitchOffset = 0): void {
    this.playTone(460 + pitchOffset * 45, 0.11, 'triangle', 0.18, 0, 680 + pitchOffset * 45);
  }

  playSuccess(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      this.playTone(freq, 0.22, 'triangle', 0.17, i * 0.09);
    });
  }

  playGentleRetry(): void {
    // Soft warm boing — never harsh or scary
    this.playTone(392, 0.16, 'sine', 0.12, 0, 330);
    this.playTone(330, 0.22, 'sine', 0.11, 0.14, 370);
  }

  playLevelComplete(): void {
    const fanfare = [
      { f: 523.25, d: 0.16, t: 0 },
      { f: 659.25, d: 0.16, t: 0.12 },
      { f: 783.99, d: 0.16, t: 0.24 },
      { f: 1046.5, d: 0.42, t: 0.36 },
      { f: 783.99, d: 0.16, t: 0.56 },
      { f: 1046.5, d: 0.55, t: 0.7 },
    ];
    fanfare.forEach((n) => {
      this.playTone(n.f, n.d, 'triangle', 0.2, n.t);
      this.playTone(n.f * 0.5, n.d, 'sine', 0.1, n.t);
    });
  }

  playAnimalSound(animalKey: string): void {
    switch (animalKey) {
      case 'kucing':
        this.playTone(620, 0.18, 'triangle', 0.18, 0, 880);
        this.playTone(880, 0.32, 'sine', 0.18, 0.16, 460);
        break;
      case 'anjing':
        this.playTone(260, 0.11, 'sawtooth', 0.13, 0, 170);
        this.playTone(280, 0.13, 'sawtooth', 0.13, 0.18, 165);
        break;
      case 'sapi':
        this.playTone(145, 0.55, 'sawtooth', 0.11, 0, 125);
        this.playTone(290, 0.5, 'sine', 0.08, 0.04, 240);
        break;
      case 'bebek':
        this.playTone(420, 0.11, 'square', 0.08, 0, 330);
        this.playTone(430, 0.12, 'square', 0.08, 0.16, 320);
        this.playTone(410, 0.14, 'square', 0.08, 0.32, 310);
        break;
      case 'burung':
        this.playTone(1350, 0.09, 'sine', 0.14, 0, 1850);
        this.playTone(1550, 0.1, 'sine', 0.14, 0.13, 2100);
        this.playTone(1450, 0.12, 'sine', 0.14, 0.27, 1950);
        break;
      case 'katak':
        this.playTone(190, 0.1, 'triangle', 0.18, 0, 360);
        this.playTone(200, 0.12, 'triangle', 0.18, 0.18, 390);
        break;
      case 'gajah':
        this.playTone(290, 0.25, 'sawtooth', 0.12, 0, 620);
        this.playTone(620, 0.35, 'triangle', 0.15, 0.22, 480);
        break;
      case 'singa':
        this.playTone(135, 0.45, 'sawtooth', 0.13, 0, 95);
        this.playTone(180, 0.4, 'triangle', 0.12, 0.05, 110);
        break;
      case 'kambing':
        this.playTone(340, 0.14, 'triangle', 0.14, 0, 380);
        this.playTone(370, 0.14, 'triangle', 0.14, 0.14, 320);
        this.playTone(350, 0.18, 'triangle', 0.14, 0.28, 300);
        break;
      default:
        this.playPop();
    }
  }

  speak(text: string, onEnd?: () => void): void {
    if (!this.voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onEnd) window.setTimeout(onEnd, 350);
      return;
    }

    try {
      const synth = window.speechSynthesis;
      synth.cancel();

      const utter = new SpeechSynthesisUtterance(text);
      const voices = synth.getVoices();
      const idVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith('id')) ||
        voices.find((v) => v.name.toLowerCase().includes('indonesia'));

      if (idVoice) {
        utter.voice = idVoice;
      }
      utter.lang = 'id-ID';
      utter.rate = 0.94;
      utter.pitch = 1.12;
      utter.volume = Math.max(0.1, this.masterVolume);

      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        if (onEnd) onEnd();
      };

      utter.onend = done;
      utter.onerror = done;

      synth.speak(utter);
      // Safety fallback if browser speechSynthesis never fires onend
      window.setTimeout(done, Math.max(2200, text.length * 95));
    } catch {
      if (onEnd) window.setTimeout(onEnd, 350);
    }
  }

  stopSpeech(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }
}

export const gameAudio = new GameAudioEngine();

export const PRAISE_PHRASES = [
  'Hebat sekali! Kamu pintar!',
  'Bagus sekali! Jawabanmu benar!',
  'Luar biasa! Bimo dan Lala bangga padamu!',
  'Pintar sekali! Ayo lanjutkan!',
  'Hore! Kamu berhasil menjawab dengan tepat!',
];

export function getRandomPraise(): string {
  return PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)];
}
