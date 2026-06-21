/**
 * @file PitchDisplay.jsx
 * Left-hand panel: current note, frequency, tuner gauge, cents value,
 * and an "In Tune / Out Of Tune / Silence" status badge.
 */

import clsx from "clsx";
import TunerGauge from "./TunerGauge.jsx";

const STATUS_LABEL = {
  in_tune: "In Tune",
  out_of_tune: "Out of Tune",
  silence: "Listening…",
};

/**
 * @param {Object} props
 * @param {import("../types/pitch.js").PitchFrame | null} props.frame
 * @param {string} [props.className]
 */
export default function PitchDisplay({ frame, className }) {
  const hasSignal = frame && frame.status !== "silence" && frame.note != null;
  const status = frame?.status ?? "silence";
  const inTune = status === "in_tune";
  const cents = hasSignal ? frame.cents ?? 0 : 0;

  return (
    <div className={clsx("flex w-full max-w-[170px] flex-col gap-3", className)}>
      {/* Note, Gauge, and Cents arranged in three rows to avoid overlap */}
      <div className="grid h-[145px] w-full grid-rows-[auto_1fr_auto_auto] items-center">
        {/* Note + frequency (top) */}
        <div className="text-center">
          <div className="text-4xl font-semibold leading-none tracking-tight text-foreground tabular-nums">
            {hasSignal ? frame.note : "—"}
          </div>
          <div className="mt-1 text-xs text-muted-foreground tabular-nums">
            {hasSignal ? `${frame.frequency.toFixed(1)} Hz` : "No signal"}
          </div>
        </div>

        {/* Gauge (middle) */}
        <div className="flex items-center justify-center">
          <div className="h-[84px] w-full">
            <TunerGauge cents={cents} inTune={inTune} />
          </div>
        </div>

        {/* Cents (bottom) */}
        <div className="text-center">
          <div
            className={clsx(
              "text-3xl font-semibold leading-none tabular-nums transition-colors duration-200",
              !hasSignal && "text-muted-foreground",
              hasSignal && inTune && "text-[var(--tuner-good,#34d399)]",
              hasSignal && !inTune && "text-[var(--tuner-bad,#f5a524)]"
            )}
          >
            {hasSignal ? `${cents > 0 ? "+" : ""}${cents}` : "--"}
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">cents</div>
        </div>

        {/* Status badge (centered) */}
        <div className="flex justify-center">
          <span
            className={clsx(
              "inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors duration-200",
              !hasSignal && "bg-muted/60 text-muted-foreground",
              hasSignal && inTune && "bg-[var(--tuner-good,#3ecf72)]/20 text-[var(--tuner-good,#3ecf72)]",
              hasSignal && !inTune && "bg-[var(--tuner-bad,#f0a93a)]/20 text-[var(--tuner-bad,#f0a93a)]"
            )}
          >
            {STATUS_LABEL[status]}
          </span>
        </div>
      </div>
      
    </div>
  );
}
