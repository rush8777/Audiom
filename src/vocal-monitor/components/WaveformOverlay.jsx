/**
 * @file WaveformOverlay.jsx
 * Renders a grey, semi-transparent amplitude waveform behind the pitch
 * line. Designed to consume a separate `WaveformFrame[]` stream in the
 * future; for now amplitude is derived from mock data so the layer
 * composes correctly without backend support (see utils/mockWaveform.js).
 */

import { useMemo } from "react";

/**
 * @param {Object} props
 * @param {{ timestamp: number, amplitude: number }[]} props.data
 * @param {number} props.width
 * @param {number} props.height
 * @param {number} [props.centerY] - absolute SVG y for the waveform's vertical center; defaults to height/2
 * @param {(t: number) => number} props.xScale - maps timestamp -> x px
 */
export default function WaveformOverlay({ data, width, height, centerY, xScale }) {
  const waveform = useMemo(() => {
    if (!data || data.length === 0) return { bars: [] };

    const midY = centerY ?? height / 2;
    const bars = data.map((d, index) => {
      const x = xScale(d.timestamp);
      const amp = Math.max(0, Math.min(1, d.amplitude));
      const shapeHeight = height * (0.045 + amp * 0.22);
      const taper = 0.65 + Math.min(0.35, index / Math.max(1, data.length - 1));
      const barHeight = shapeHeight * taper;
      const y1 = midY - barHeight / 2;
      const y2 = midY + barHeight / 2;
      return { x, y1, y2, barHeight };
    });

    return { bars };
  }, [data, height, centerY, xScale]);

  if (waveform.bars.length === 0) return null;

  // Fixed bar thickness with a small gap, instead of one continuous
  // stroke-width-as-bar-spacing line, so bars read as discrete columns
  // like a standard audio waveform rather than a filled blob.
  const rawPitch = width / Math.max(1, waveform.bars.length);
  const barWidth = Math.max(1.2, Math.min(2.4, rawPitch * 0.45));

  return (
    <g className="pointer-events-none" aria-hidden="true">
      {waveform.bars.map((b, i) => (
        <line
          key={i}
          x1={b.x}
          y1={b.y1}
          x2={b.x}
          y2={b.y2}
          stroke="currentColor"
          strokeWidth={barWidth}
          strokeOpacity={0.12}
          strokeLinecap="round"
          className="text-white"
        />
      ))}
    </g>
  );
}
