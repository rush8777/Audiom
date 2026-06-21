/**
 * @file mockWaveform.js
 * Generates a plausible amplitude track synced to pitch history.
 * Stands in for a future `WaveformFrame[]` stream from the backend
 * (mic amplitude, sampled alongside pitch detection).
 */

/**
 * @param {import("../types/pitch.js").PitchFrame[]} history
 * @returns {{ timestamp: number, amplitude: number }[]}
 */
export function deriveMockWaveform(history) {
  let seed = 1234;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  return history.map((frame, i) => {
    const voiced = frame.status !== "silence";
    const confidence = typeof frame.confidence === "number" ? frame.confidence : 0.5;
    const base = voiced ? 0.08 + confidence * 0.28 : 0.03 + rand() * 0.03;
    const pulse = voiced ? (0.04 + confidence * 0.1) * Math.abs(Math.sin(i * 0.55 + frame.timestamp * 0.8)) : 0;
    const amplitude = Math.min(1, base + pulse + (voiced ? rand() * 0.04 : 0));
    return { timestamp: frame.timestamp, amplitude };
  });
}
