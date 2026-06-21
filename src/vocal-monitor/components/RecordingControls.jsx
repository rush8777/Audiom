/**
 * @file RecordingControls.jsx
 * Centered transport bar: mic icon, large glowing record/stop button,
 * elapsed timer, recording status dot, and a Finish action.
 */

import { Mic } from "lucide-react";
import clsx from "clsx";

/**
 * @param {Object} props
 * @param {boolean} props.isRecording
 * @param {number} props.elapsedSeconds
 * @param {() => void} props.onToggleRecord
 * @param {() => void} props.onFinish
 * @param {string} [props.className]
 */
export default function RecordingControls({
  isRecording,
  elapsedSeconds,
  onToggleRecord,
  onFinish,
  className,
}) {
  const minutes = Math.floor(elapsedSeconds / 60);
  const seconds = elapsedSeconds % 60;
  const formatted = `${String(minutes).padStart(2, "0")}:${seconds.toFixed(1).padStart(4, "0")}`;

  return (
    <div className={clsx("flex items-center justify-center gap-5", className)}>
      <button
        type="button"
        aria-label="Microphone settings"
        className="rounded-full p-1.5 text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
      >
        <Mic className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={onToggleRecord}
        aria-pressed={isRecording}
        aria-label={isRecording ? "Stop recording" : "Start recording"}
        className={clsx(
          "relative flex h-12 w-12 items-center justify-center rounded-full",
          "bg-background border-2 transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          isRecording
            ? "border-red-500 shadow-[0_0_16px_2px_rgba(239,68,68,0.35)]"
            : "border-muted-foreground/40 hover:border-foreground/60"
        )}
      >
        {isRecording ? (
          <span className="relative z-10 h-4 w-4 rounded-[3px] bg-red-500" />
        ) : (
          <span className="relative z-10 h-4 w-4 rounded-full bg-red-500" />
        )}
      </button>

      <div className="flex min-w-[78px] flex-col items-start">
        <span className="text-sm font-medium text-foreground tabular-nums">{formatted}</span>
        {isRecording && (
          <span className="flex items-center gap-1.5 text-xs text-red-500">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
            Recording
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={onFinish}
        disabled={!isRecording}
        className={clsx(
          "text-xs font-medium transition-colors duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] rounded-md px-2 py-1",
          isRecording
            ? "text-foreground hover:text-foreground/80"
            : "text-muted-foreground/40 cursor-not-allowed"
        )}
      >
        Finish
      </button>
    </div>
  );
}
