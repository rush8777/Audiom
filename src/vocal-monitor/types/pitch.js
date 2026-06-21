/**
 * @file Pitch monitoring type definitions (JSDoc typedefs).
 * Mirrors the future FastAPI WebSocket contract exactly so the mock
 * service and the real PitchSocketService are drop-in interchangeable.
 */

/**
 * @typedef {Object} PitchFrame
 * @property {number} timestamp - Seconds since recording start.
 * @property {number|null} frequency - Detected fundamental frequency in Hz.
 * @property {string|null} note - Note name, e.g. "A4".
 * @property {number|null} midi - MIDI note number (60 = C4, 69 = A4).
 * @property {number|null} cents - Deviation from the nearest note, -50..+50.
 * @property {number} confidence - Detection confidence, 0..1.
 * @property {"in_tune"|"out_of_tune"|"silence"} status
 */

/**
 * @typedef {Object} WaveformFrame
 * @property {number} timestamp
 * @property {number} amplitude - 0..1 normalized amplitude.
 */

/**
 * @typedef {Object} PitchMonitorState
 * @property {PitchFrame|null} currentFrame
 * @property {PitchFrame[]} history
 * @property {boolean} isRecording
 * @property {"connected"|"connecting"|"disconnected"} connectionStatus
 */

export const HISTORY_WINDOW_SECONDS = 20;
export const UPDATES_PER_SECOND = 20;
export const MAX_HISTORY_POINTS = HISTORY_WINDOW_SECONDS * UPDATES_PER_SECOND; // 400

export const MIDI_C4 = 60;

const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

/**
 * Convert a MIDI number to a note name, e.g. 69 -> "A4".
 * @param {number} midi
 * @returns {string}
 */
export function midiToNoteName(midi) {
  const rounded = Math.round(midi);
  const octave = Math.floor(rounded / 12) - 1;
  const name = NOTE_NAMES[((rounded % 12) + 12) % 12];
  return `${name}${octave}`;
}

/**
 * Convert a MIDI number to frequency in Hz (A4 = 69 = 440Hz).
 * @param {number} midi
 * @returns {number}
 */
export function midiToFrequency(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}
