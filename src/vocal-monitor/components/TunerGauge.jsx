/**
 * @file TunerGauge.jsx
 * Semi-circle cents gauge (-50..+50) with an animated needle.
 * Visually: a thin grey arc with a short green/amber needle marker
 * near the apex, matching a minimal hardware-tuner aesthetic.
 */

import { useMemo } from "react";
import clsx from "clsx";

/**
 * @param {Object} props
 * @param {number} props.cents - Deviation in cents, clamped to [-50, 50].
 * @param {boolean} [props.inTune=true] - Drives needle color.
 * @param {string} [props.className]
 */
export default function TunerGauge({ cents = 0, inTune = true, className }) {
  const clamped = Math.max(-50, Math.min(50, cents ?? 0));
  // Map -50..50 -> 180deg..0deg (needle sweeps left-to-right across the arc)
  const angle = useMemo(() => 180 - ((clamped + 50) / 100) * 180, [clamped]);

  const cx = 100;
  const cy = 86;
  const r = 76;

  const needleColor = inTune ? "var(--tuner-good, #3ecf72)" : "var(--tuner-bad, #f0a93a)";

  const rad = (angle * Math.PI) / 180;
  const baseX = cx + r * Math.cos(rad);
  const baseY = cy - r * Math.sin(rad);
  const tipX = cx + (r - 18) * Math.cos(rad);
  const tipY = cy - (r - 18) * Math.sin(rad);

  return (
    <div className={clsx("relative w-full select-none", className)}>
      <svg
        viewBox="0 0 200 100"
        className="w-full h-full overflow-visible"
        role="img"
        aria-label={`Tuner gauge, ${clamped > 0 ? "+" : ""}${clamped} cents`}
      >
        {/* Background arc track */}
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="text-muted-foreground"
        />

        {/* Needle marker: short radial tick near the arc */}
        <line
          x1={baseX}
          y1={baseY}
          x2={tipX}
          y2={tipY}
          stroke={needleColor}
          strokeWidth="4"
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 4px ${needleColor})` }}
          className="transition-all duration-150 ease-out"
        />
      </svg>

      <div className="flex justify-between text-xs text-muted-foreground -mt-1">
        <span>-50</span>
        <span>+50</span>
      </div>
    </div>
  );
}
