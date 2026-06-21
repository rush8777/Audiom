/**
 * @file VocalMonitor.jsx
 * Top-level page: composes TopNav, PitchDisplay, PitchGraph, and
 * RecordingControls inside the dark dashboard shell shown in the
 * design reference. Drives state via usePitchMonitor + MockPitchService.
 *
 * To go live: replace `mockPitchService` with `pitchSocketService`
 * (services/pitchSocket.js) — no other code in this file changes.
 */

import { useMemo } from "react";
import clsx from "clsx";
import TopNav from "../components/TopNav.jsx";
import PitchDisplay from "../components/PitchDisplay.jsx";
import PitchGraph from "../components/PitchGraph.jsx";
import RecordingControls from "../components/RecordingControls.jsx";
import { usePitchMonitor } from "../hooks/usePitchMonitor.js";
import { mockPitchService } from "../services/mockPitchService.js";

/**
 * @param {Object} props
 * @param {string} [props.className]
 */
export default function VocalMonitor({ className }) {
  const pitchService = useMemo(() => mockPitchService, []);
  const { currentFrame, history, isRecording, elapsedSeconds, start, stop } =
    usePitchMonitor(pitchService);

  const handleToggleRecord = () => {
    if (isRecording) {
      stop();
    } else {
      start();
    }
  };

  return (
    <div
      className={clsx(
        "relative min-h-screen w-full bg-background text-foreground overflow-hidden",
        className
      )}
    >
      {/* Soft green pill glow (smaller and centered) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[120px] left-1/2 -translate-x-1/2 w-[900px] h-[220px] rounded-full opacity-90"
        style={{
          background:
            "radial-gradient(ellipse 40% 60% at 50% 100%, #0f3d24 0%, #0a2417 35%, transparent 70%)",
          filter: "blur(24px)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-4 pb-7 pt-4 sm:px-6">
        {/* Top nav */}
        <TopNav className="mb-5" />

        {/* Dashboard container */}
        <div className="w-full max-w-[1180px] overflow-hidden rounded-xl">
          <div className="flex flex-col gap-4 p-3 sm:p-4 lg:flex-row lg:items-stretch">
            {/* Left panel */}
            <div className="flex w-full flex-shrink-0 lg:w-[190px] lg:items-center">
              <PitchDisplay frame={currentFrame} />
            </div>

            {/* Chart area */}
            <div className="h-[60vh] min-w-0 flex-1">
              <PitchGraph history={history} elapsedSeconds={elapsedSeconds} />
            </div>
          </div>
        </div>

        {/* Recording controls */}
        <RecordingControls
          className="mt-6"
          isRecording={isRecording}
          elapsedSeconds={elapsedSeconds}
          onToggleRecord={handleToggleRecord}
          onFinish={stop}
        />
      </div>
    </div>
  );
}
