# F1 Race Engineer Console

Block 2 adds the replay engine: timeline scrubbing, play/pause, replay speed, event markers, and track-position playback for the selected sample car.

## Run locally

```bash
npm run dev
```

The app uses a small Node static server included in `scripts/serve.mjs`, so there are no package dependencies to install for this block.

If `npm` is not available in the current Windows shell:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/dev.ps1
```

## Check

```bash
npm run check
```

If `npm` is not available in the current Windows shell:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/check.ps1
```

## Visual direction

The UI uses an Industrial anchor:

- black surfaces: `#000000` and `#0B0C0A`
- mono typography for every control and label
- one signal color: `#00E676`
- flat 1px borders, square corners, and tabular numerics

The differentiator for this block is a replay console where timeline, speed controls, event log, track markers, leaderboard highlight, gaps, and tyre state all read from the same frame marker.

## Current structure

```text
.
|-- index.html
|-- package.json
|-- scripts/
|   |-- check.mjs
|   `-- serve.mjs
`-- src/
    |-- assets/
    |   `-- circuit-reference.svg
    |-- data.js
    |-- main.js
    `-- styles.css
```

All displayed telemetry is local sample data and is labeled as such in the UI.
