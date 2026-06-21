/**
 * @file usePitchMonitor.js
 * Central state store for the vocal pitch monitor UI.
 * Subscribes to a pitch service (mock or real, same interface) and
 * maintains a rolling history buffer of the configured window size.
 *
 * Components never touch the service or socket directly — they only
 * read state and call start/stop from this hook.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { MAX_HISTORY_POINTS } from "../types/pitch.js";

/**
 * @param {Object} pitchService - Object implementing connect/disconnect/subscribe/onStatusChange.
 * @returns {{
 *   currentFrame: import("../types/pitch.js").PitchFrame | null,
 *   history: import("../types/pitch.js").PitchFrame[],
 *   isRecording: boolean,
 *   connectionStatus: "connected"|"connecting"|"disconnected",
 *   elapsedSeconds: number,
 *   start: () => void,
 *   stop: () => void,
 * }}
 */
export function usePitchMonitor(pitchService) {
  const [currentFrame, setCurrentFrame] = useState(null);
  const [history, setHistory] = useState([]);
  const [isRecording, setIsRecording] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState("disconnected");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const historyRef = useRef([]);
  const startTimeRef = useRef(null);

  useEffect(() => {
    const unsubFrame = pitchService.subscribe((frame) => {
      setCurrentFrame(frame);
      const next = [...historyRef.current, frame];
      if (next.length > MAX_HISTORY_POINTS) next.shift();
      historyRef.current = next;
      setHistory(next);
      if (startTimeRef.current != null) {
        setElapsedSeconds(frame.timestamp);
      }
    });
    const unsubStatus = pitchService.onStatusChange((status) => {
      setConnectionStatus(status);
    });
    return () => {
      unsubFrame();
      unsubStatus();
    };
  }, [pitchService]);

  const start = useCallback(() => {
    historyRef.current = [];
    setHistory([]);
    setCurrentFrame(null);
    setElapsedSeconds(0);
    startTimeRef.current = Date.now();
    setIsRecording(true);
    pitchService.reset?.();
    pitchService.connect();
  }, [pitchService]);

  const stop = useCallback(() => {
    setIsRecording(false);
    startTimeRef.current = null;
    pitchService.disconnect();
  }, [pitchService]);

  return {
    currentFrame,
    history,
    isRecording,
    connectionStatus,
    elapsedSeconds,
    start,
    stop,
  };
}
