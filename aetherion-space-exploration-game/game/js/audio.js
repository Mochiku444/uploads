export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.droneOsc = null;
  }

  init() {
    if (!this.enabled || this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.startAmbientPad();
  }

  setEnabled(flag) {
    this.enabled = flag;
    if (!flag && this.ctx) {
      this.ctx.suspend();
    } else if (flag) {
      if (!this.ctx) this.init();
      else this.ctx.resume();
    }
  }

  startAmbientPad() {
    if (!this.ctx || this.droneOsc) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 55;
    gain.gain.value = 0.035;
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    this.droneOsc = osc;
  }

  playTone(freq, duration = 0.18, type = 'triangle', volume = 0.09, slideTo = null) {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playScanPulse() {
    this.playTone(320, 0.35, 'sine', 0.08, 640);
  }

  playDiscovery() {
    this.playTone(523.25, 0.16, 'triangle', 0.12);
    setTimeout(() => this.playTone(659.25, 0.16, 'triangle', 0.12), 110);
    setTimeout(() => this.playTone(1046.5, 0.35, 'sine', 0.14), 220);
  }

  playMineHit() {
    this.playTone(140, 0.08, 'sawtooth', 0.05, 80);
  }

  playCraft() {
    this.playTone(440, 0.14, 'sine', 0.1, 880);
  }
}
