/**
 * @file PitchGraph.jsx
 * Main chart area with a dark panel, dense grid, waveform underlay, and
 * a segmented pitch trace.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import WaveformOverlay from "./WaveformOverlay.jsx";
import { deriveMockWaveform } from "../utils/mockWaveform.js";
import { midiToNoteName, HISTORY_WINDOW_SECONDS } from "../types/pitch.js";

const MIDI_MIN = 60; // C4
const MIDI_MAX = 72; // C5
const PADDING = { top: 14, right: 22, bottom: 30, left: 50 };

/**
 * @param {Object} props
 * @param {import("../types/pitch.js").PitchFrame[]} props.history
 * @param {number} [props.elapsedSeconds]
 * @param {string} [props.className]
 */
export default function PitchGraph({ history, elapsedSeconds = 0, className }) {
  const containerRef = useRef(null);
  const [size, setSize] = useState({ width: 900, height: 340 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        setSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { width, height } = size;
  const innerW = Math.max(0, width - PADDING.left - PADDING.right);
  const innerH = Math.max(0, height - PADDING.top - PADDING.bottom);

  const windowEnd = Math.max(elapsedSeconds, HISTORY_WINDOW_SECONDS);
  const windowStart = windowEnd - HISTORY_WINDOW_SECONDS;

  const xScale = useMemo(
    () => (t) => PADDING.left + ((t - windowStart) / HISTORY_WINDOW_SECONDS) * innerW,
    [windowStart, innerW]
  );
  const yScale = useMemo(
    () => (midi) =>
      PADDING.top + (1 - (midi - MIDI_MIN) / (MIDI_MAX - MIDI_MIN)) * innerH,
    [innerH]
  );

  const noteTicks = useMemo(() => {
    const ticks = [];
    for (let m = MIDI_MIN; m <= MIDI_MAX; m += 2) {
      ticks.push({ midi: m, label: midiToNoteName(m) });
    }
    return ticks;
  }, []);

  const timeTicks = useMemo(() => {
    const ticks = [];
    const startTick = Math.ceil(windowStart / 2) * 2;
    for (let t = startTick; t <= windowEnd; t += 2) {
      if (t < windowStart) continue;
      ticks.push(t);
    }
    return ticks;
  }, [windowStart, windowEnd]);

  const segments = useMemo(() => {
    const voiced = history.filter((f) => f.status !== "silence" && f.midi != null);
    if (voiced.length < 2) return [];

    const segs = [];
    let current = { color: voiced[0].status, points: [voiced[0]] };

    for (let i = 1; i < voiced.length; i++) {
      const f = voiced[i];
      const prev = voiced[i - 1];
      const gap = f.timestamp - prev.timestamp > 0.5;
      if (f.status !== current.color || gap) {
        segs.push(current);
        current = { color: f.status, points: [prev, f] };
      } else {
        current.points.push(f);
      }
    }

    segs.push(current);
    return segs;
  }, [history]);

  const waveformData = useMemo(() => deriveMockWaveform(history), [history]);

  const pathFor = (points) =>
    points
      .map(
        (p, i) =>
          `${i === 0 ? "M" : "L"} ${xScale(p.timestamp).toFixed(2)} ${yScale(p.midi).toFixed(2)}`
      )
      .join(" ");

  const formatTime = (t) => {
    const m = Math.floor(Math.max(0, t) / 60);
    const s = Math.floor(Math.max(0, t) % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  return (
    <div
      ref={containerRef}
      className={clsx(
        "relative h-full min-h-[300px] w-full overflow-hidden rounded-[24px] border border-white/6 bg-[#040507] shadow-[0_28px_90px_rgba(0,0,0,0.48)]",
        className
      )}
    >
      <svg width={width} height={height} className="relative block overflow-visible">
        <defs>
          <filter id="pitch-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {noteTicks.map(({ midi, label }) => (
          <g key={midi}>
            <line
              x1={PADDING.left}
              x2={width - PADDING.right}
              y1={yScale(midi)}
              y2={yScale(midi)}
              stroke="currentColor"
              strokeOpacity={0.09}
              strokeDasharray="4 5"
              className="text-white"
            />
            <text
              x={PADDING.left - 14}
              y={yScale(midi)}
              textAnchor="end"
              dominantBaseline="middle"
              className="fill-muted-foreground text-[10px] tabular-nums"
            >
              {label}
            </text>
          </g>
        ))}

        {timeTicks.map((t) => (
          <g key={t}>
            <line
              x1={xScale(t)}
              x2={xScale(t)}
              y1={PADDING.top}
              y2={height - PADDING.bottom}
              stroke="currentColor"
              strokeOpacity={0.08}
              className="text-white"
            />
            <text
              x={xScale(t)}
              y={height - PADDING.bottom + 20}
              textAnchor="middle"
              className="fill-muted-foreground text-[10px] tabular-nums"
            >
              {formatTime(t)}
            </text>
          </g>
        ))}

        <WaveformOverlay
          data={waveformData}
          width={innerW}
          height={innerH}
          centerY={PADDING.top + innerH / 2}
          xScale={xScale}
        />

        <g style={{ filter: "url(#pitch-glow)" }}>
          {segments.map((seg, i) => (
            <g key={i}>
              <path
                d={pathFor(seg.points)}
                fill="none"
                stroke="var(--tuner-good, #32d46d)"
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ))}
        </g>
      </svg>

      {history.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
          Waiting for audio input...
        </div>
      )}
    </div>
  );
}
