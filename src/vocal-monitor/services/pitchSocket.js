/**
 * @file pitchSocket.js
 * Real WebSocket transport for ws://localhost:8000/ws/pitch.
 *
 * This implements the EXACT same public API as MockPitchService:
 *   connect(), disconnect(), subscribe(listener), unsubscribe(listener),
 *   onStatusChange(listener)
 *
 * Because the surface matches, swapping the data source in the page
 * component is a one-line change:
 *
 *   import { mockPitchService as pitchService } from "../services/mockPitchService";
 *   // becomes:
 *   import { pitchSocketService as pitchService } from "../services/pitchSocket";
 *
 * No component needs to change.
 */

const DEFAULT_URL = "ws://localhost:8000/ws/pitch";

export class PitchSocketService {
  /** @param {string} [url] */
  constructor(url = DEFAULT_URL) {
    this.url = url;
    /** @type {WebSocket|null} */
    this._socket = null;
    this._listeners = new Set();
    this._statusListeners = new Set();
    this._reconnectTimer = null;
    this.status = "disconnected";
  }

  _setStatus(status) {
    this.status = status;
    this._statusListeners.forEach((cb) => cb(status));
  }

  connect() {
    if (this._socket) return;
    this._setStatus("connecting");
    try {
      this._socket = new WebSocket(this.url);
    } catch {
      this._setStatus("disconnected");
      this._scheduleReconnect();
      return;
    }

    this._socket.onopen = () => {
      this._setStatus("connected");
    };

    this._socket.onmessage = (event) => {
      try {
        /** @type {import("../types/pitch.js").PitchFrame} */
        const frame = JSON.parse(event.data);
        this._listeners.forEach((cb) => cb(frame));
      } catch {
        // Ignore malformed frames; production code should log via telemetry.
      }
    };

    this._socket.onclose = () => {
      this._setStatus("disconnected");
      this._socket = null;
      this._scheduleReconnect();
    };

    this._socket.onerror = () => {
      this._socket?.close();
    };
  }

  _scheduleReconnect() {
    if (this._reconnectTimer) return;
    this._reconnectTimer = setTimeout(() => {
      this._reconnectTimer = null;
      this.connect();
    }, 1500);
  }

  disconnect() {
    if (this._reconnectTimer) {
      clearTimeout(this._reconnectTimer);
      this._reconnectTimer = null;
    }
    this._socket?.close();
    this._socket = null;
    this._setStatus("disconnected");
  }

  /** @param {(frame: import("../types/pitch.js").PitchFrame) => void} listener */
  subscribe(listener) {
    this._listeners.add(listener);
    return () => this.unsubscribe(listener);
  }

  unsubscribe(listener) {
    this._listeners.delete(listener);
  }

  onStatusChange(listener) {
    this._statusListeners.add(listener);
    return () => this._statusListeners.delete(listener);
  }
}

export const pitchSocketService = new PitchSocketService();
