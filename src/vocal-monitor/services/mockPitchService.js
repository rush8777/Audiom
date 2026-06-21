/**
 * @file MockPitchService
 * Emits PitchFrame objects on a fixed interval (default 50ms / 20fps),
 * simulating a realistic vocal performance: note holds, gentle drift,
 * occasional sharp/flat excursions, and brief silences.
 *
 * This class implements the exact same public surface that a future
 * `PitchSocketService` (backed by `ws://localhost:8000/ws/pitch`) will
 * implement: connect / disconnect / subscribe / unsubscribe.
 * Components depend only on this surface, never on transport details,
 * so swapping the mock for the real socket service requires no
 * component changes — only a different import in the page/container.
 */

import { midiToNoteName, midiToFrequency } from "../types/pitch.js";

/** A gentle melodic contour (MIDI notes) the simulator walks through. */
const MELODY_MIDI = [67, 69, 69, 69, 67, 65, 67, 69, 71, 71, 69, 67, 69];

/**
 * @callback FrameListener
 * @param {import("../types/pitch.js").PitchFrame} frame
 */

export class MockPitchService {
  /**
   * @param {Object} [options]
   * @param {number} [options.intervalMs=50]
   */
  constructor(options = {}) {
    this.intervalMs = options.intervalMs ?? 50;
    /** @type {Set<FrameListener>} */
    this._listeners = new Set();
    /** @type {Set<(status: "connected"|"connecting"|"disconnected") => void>} */
    this._statusListeners = new Set();
    this._timer = null;
    this._t = 0;
    this._melodyIndex = 0;
    this._noteProgress = 0;
    this._noteHoldFrames = this._randomHold();
    this._driftPhase = Math.random() * Math.PI * 2;
    this._silenceUntil = -1;
    this._targetMidi = MELODY_MIDI[0];
    this._currentMidi = MELODY_MIDI[0];
    this.status = "disconnected";
  }

  _randomHold() {
    // Hold a note for 1.2s - 3.2s worth of frames
    return Math.floor(((1.2 + Math.random() * 2) * 1000) / this.intervalMs);
  }

  /** Reset the simulator so a new recording session starts from t=0. */
  reset() {
    this._t = 0;
    this._melodyIndex = 0;
    this._noteProgress = 0;
    this._noteHoldFrames = this._randomHold();
    this._driftPhase = Math.random() * Math.PI * 2;
    this._silenceUntil = -1;
    this._targetMidi = MELODY_MIDI[0];
    this._currentMidi = MELODY_MIDI[0];
    this._excursion = null;
  }

  _setStatus(status) {
    this.status = status;
    this._statusListeners.forEach((cb) => cb(status));
  }

  /** Begin emitting frames. */
  connect() {
    if (this._timer) return;
    this.reset();
    this._setStatus("connecting");
    // Simulate a brief connection handshake, matching real socket latency.
    setTimeout(() => {
      this._setStatus("connected");
      this._timer = setInterval(() => this._tick(), this.intervalMs);
    }, 220);
  }

  /** Stop emitting frames. */
  disconnect() {
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = null;
    }
    this._setStatus("disconnected");
  }

  /**
   * @param {FrameListener} listener
   * @returns {() => void} unsubscribe function
   */
  subscribe(listener) {
    this._listeners.add(listener);
    return () => this.unsubscribe(listener);
  }

  /** @param {FrameListener} listener */
  unsubscribe(listener) {
    this._listeners.delete(listener);
  }

  /** @param {(status: "connected"|"connecting"|"disconnected") => void} listener */
  onStatusChange(listener) {
    this._statusListeners.add(listener);
    return () => this._statusListeners.delete(listener);
  }

  _tick() {
    this._t += this.intervalMs / 1000;

    // Occasionally trigger a silence gap (~1.5% chance per tick, 4-12 frames long)
    const inSilence = this._t < this._silenceUntil;
    if (!inSilence && Math.random() < 0.0015) {
      this._silenceUntil = this._t + (4 + Math.random() * 8) * (this.intervalMs / 1000);
    }

    if (this._t < this._silenceUntil) {
      const frame = {
        timestamp: Number(this._t.toFixed(2)),
        frequency: null,
        note: null,
        midi: null,
        cents: null,
        confidence: Number((0.05 + Math.random() * 0.15).toFixed(2)),
        status: "silence",
      };
      this._emit(frame);
      return;
    }

    // Advance melody walk
    this._noteProgress += 1;
    if (this._noteProgress >= this._noteHoldFrames) {
      this._noteProgress = 0;
      this._noteHoldFrames = this._randomHold();
      this._melodyIndex = (this._melodyIndex + 1) % MELODY_MIDI.length;
      this._targetMidi = MELODY_MIDI[this._melodyIndex];
    }

    // Glide current midi toward target (portamento), plus slow vibrato/drift
    const glideSpeed = 0.18;
    this._currentMidi += (this._targetMidi - this._currentMidi) * glideSpeed;

    this._driftPhase += 0.12 + Math.random() * 0.03;
    const microDrift = Math.sin(this._driftPhase) * 0.06; // subtle vibrato in semitones
    const randomJitter = (Math.random() - 0.5) * 0.03;

    // Occasional sharp/flat excursion (~1% chance), decaying back over ~15 frames
    if (!this._excursion && Math.random() < 0.01) {
      this._excursion = {
        amount: (Math.random() < 0.5 ? -1 : 1) * (0.18 + Math.random() * 0.22),
        framesLeft: 10 + Math.floor(Math.random() * 12),
      };
    }
    let excursionAmount = 0;
    if (this._excursion) {
      excursionAmount = this._excursion.amount * (this._excursion.framesLeft / 22);
      this._excursion.framesLeft -= 1;
      if (this._excursion.framesLeft <= 0) this._excursion = null;
    }

    const effectiveMidi = this._currentMidi + microDrift + randomJitter + excursionAmount;
    const nearestMidi = Math.round(effectiveMidi);
    const cents = Math.round((effectiveMidi - nearestMidi) * 100);
    const clampedCents = Math.max(-50, Math.min(50, cents));
    const frequency = midiToFrequency(effectiveMidi);
    const note = midiToNoteName(nearestMidi);
    const status = Math.abs(clampedCents) <= 15 ? "in_tune" : "out_of_tune";

    const frame = {
      timestamp: Number(this._t.toFixed(2)),
      frequency: Number(frequency.toFixed(1)),
      note,
      midi: nearestMidi,
      cents: clampedCents,
      confidence: Number((0.85 + Math.random() * 0.14).toFixed(2)),
      status,
    };

    this._emit(frame);
  }

  _emit(frame) {
    this._listeners.forEach((cb) => cb(frame));
  }
}

/** Shared singleton instance — convenient default export for quick wiring. */
export const mockPitchService = new MockPitchService({ intervalMs: 50 });
