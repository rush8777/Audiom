# Vocal Pitch Monitor

A production-ready vocal pitch monitoring dashboard, built to match the
reference design pixel-for-pixel: centered pill nav, left-hand tuner panel
(note, frequency, semi-circle gauge, cents, status badge), a glowing
green/amber pitch line over a grey waveform on a dark grid, and a
centered recording transport bar.

Pure frontend — no pitch detection logic. A deterministic mock streaming
service drives the UI with realistic vocal-style data (note holds, glides,
vibrato, occasional sharp/flat excursions, occasional silence) at 20fps,
using the **exact** data contract the real FastAPI WebSocket backend will
emit, so swapping to production requires changing one import.

## File map

```
components/
  TopNav.jsx              Centered pill nav (Overview/Analytics/Reports/Settings)
  PitchDisplay.jsx         Left panel: note, frequency, gauge, cents, status badge
  TunerGauge.jsx           Semi-circle -50..+50 cents gauge
  PitchGraph.jsx           Main chart: grid, axes, waveform layer, pitch line
  WaveformOverlay.jsx      Grey amplitude bars rendered behind the pitch line
  RecordingControls.jsx    Mic icon, record/stop button, timer, Finish
hooks/
  usePitchMonitor.js        Central state store (rolling 20s / 400pt history buffer)
services/
  mockPitchService.js      Mock 50ms streaming simulator (drop-in for dev/demo)
  pitchSocket.js            Real WebSocket client for ws://localhost:8000/ws/pitch
types/
  pitch.js                 PitchFrame / WaveformFrame JSDoc typedefs + MIDI helpers
utils/
  mockWaveform.js           Derives a plausible amplitude track from pitch history
pages/
  VocalMonitor.jsx          Composes everything into the full dashboard page
```

## Install

These components assume the project's existing stack: React 19, Tailwind v4,
`clsx`, `lucide-react`. No new dependencies are required.

```bash
npm install clsx lucide-react
```

## Design tokens

Add these custom properties alongside your existing tokens (e.g. in
`index.css`, inside `:root`). The components fall back to sane defaults via
`var(--token, fallback)` if you skip this step, but defining them keeps
colors centralized and themeable:

```css
:root {
  --tuner-good: #3ecf72;   /* in-tune green */
  --tuner-bad: #f0a93a;    /* out-of-tune amber */
}
```

Everything else (`--background`, `--foreground`, `--card`, `--muted`,
`--muted-foreground`, `--ring`, `--radius`) reuses your existing tokens.

## Usage

```jsx
import VocalMonitor from "./pages/VocalMonitor.jsx";

export default function App() {
  return <VocalMonitor />;
}
```

`VocalMonitor` owns the mock data wiring. To use the pieces individually
(e.g. embedding just the chart in another page):

```jsx
import { usePitchMonitor } from "./hooks/usePitchMonitor.js";
import { mockPitchService } from "./services/mockPitchService.js";
import PitchGraph from "./components/PitchGraph.jsx";
import PitchDisplay from "./components/PitchDisplay.jsx";

function MyPanel() {
  const { currentFrame, history, elapsedSeconds, start, stop, isRecording } =
    usePitchMonitor(mockPitchService);

  return (
    <div className="flex gap-8">
      <PitchDisplay frame={currentFrame} />
      <div className="flex-1 h-[420px]">
        <PitchGraph history={history} elapsedSeconds={elapsedSeconds} />
      </div>
    </div>
  );
}
```

## Going live (swap mock for real backend)

`MockPitchService` and `PitchSocketService` implement the identical public
surface: `connect()`, `disconnect()`, `subscribe(listener)`,
`unsubscribe(listener)`, `onStatusChange(listener)`. No component or hook
needs to change — only the import in `pages/VocalMonitor.jsx`:

```diff
- import { mockPitchService } from "../services/mockPitchService.js";
+ import { pitchSocketService } from "../services/pitchSocket.js";

- const pitchService = useMemo(() => mockPitchService, []);
+ const pitchService = useMemo(() => pitchSocketService, []);
```

## Backend contract (for reference)

```ts
interface PitchFrame {
  timestamp: number;
  frequency: number | null;
  note: string | null;
  midi: number | null;      // 60 = C4, 69 = A4 — graph Y-axis is driven by this
  cents: number | null;     // -50..+50
  confidence: number;       // 0..1
  status: "in_tune" | "out_of_tune" | "silence";
}
```

- Stream: `ws://localhost:8000/ws/pitch`, ~20 messages/sec (50ms cadence).
- The Y-axis note labels (`C4`...`C5`) are generated dynamically from MIDI
  range, never hardcoded — see `midiToNoteName()` in `types/pitch.js`.
- History buffer is capped client-side at 400 points (20s @ 20fps); older
  frames are shifted out automatically by `usePitchMonitor`.
- `WaveformOverlay` is already isolated as its own layer so a future
  `WaveformFrame[]` stream (separate amplitude channel) can replace
  `deriveMockWaveform()` without touching `PitchGraph.jsx`.

## Accessibility

- Tab bar uses `role="tablist"` / `role="tab"` / `aria-selected`.
- Record button uses `aria-pressed` + descriptive `aria-label`.
- All interactive elements have visible `focus-visible` rings using
  `var(--ring)`.
- Gauge and chart SVGs carry `role="img"` with descriptive `aria-label`s.
