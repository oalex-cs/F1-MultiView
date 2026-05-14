export const views = [
  { id: "race", label: "Dashboard" },
  { id: "replay", label: "Replay" },
  { id: "timing", label: "Timing" },
  { id: "strategy", label: "Strategy" },
  { id: "radio", label: "Radio notes" },
  { id: "setup", label: "Setup" }
];

export const sessions = [
  { id: "race", label: "Race" },
  { id: "qualifying", label: "Qualifying" },
  { id: "practice", label: "Practice" }
];

export const drivers = [
  { id: "car-a", label: "Felipe Massa", code: "MAS", number: "19" },
  { id: "car-b", label: "Fernando Alonso", code: "ALO", number: "14" }
];

export const sessionStatus = {
  label: "Brazil 2008 sample replay",
  flag: "Green",
  totalLaps: 58,
  track: "Dry",
  air: "24 C",
  trackTemp: "31 C",
  pitWindow: "Lap 16-20",
  safetyCar: "No active safety car",
  dataSource: "Local sample"
};

export const replaySpeeds = [0.5, 1, 2, 4];

export const historicalReplay = {
  title: "Brazil 2008 sample replay",
  venue: "Autodromo Jose Carlos Pace",
  scope: "Local six-frame simulation",
  sourceNote: "Sample timing, not full historical telemetry",
  baseIntervalMs: 1600
};

export const sampleFrames = [
  {
    lap: 1,
    position: "P04",
    tyre: "Medium",
    tyreCode: "M",
    tyreAge: "1L",
    gap: "+8.420",
    intervalAhead: "+1.120",
    intervalBehind: "+0.642",
    gapTarget: "+0.18",
    delta: "+0.12",
    fuel: "-0.4",
    brake: "Stable",
    ers: "78%",
    track: "Dry",
    sector: "S1",
    pitWindow: "Lap 16-20",
    stint: "Stint 1 / lap 1",
    lapTime: "1:32.618",
    note: "Baseline lap recorded for the sample session."
  },
  {
    lap: 2,
    position: "P04",
    tyre: "Medium",
    tyreCode: "M",
    tyreAge: "2L",
    gap: "+8.842",
    intervalAhead: "+1.046",
    intervalBehind: "+0.758",
    gapTarget: "-0.05",
    delta: "-0.05",
    fuel: "-0.3",
    brake: "Stable",
    ers: "75%",
    track: "Dry",
    sector: "S2",
    pitWindow: "Lap 16-20",
    stint: "Stint 1 / lap 2",
    lapTime: "1:32.431",
    note: "Sample pace improves through sector two."
  },
  {
    lap: 3,
    position: "P04",
    tyre: "Medium",
    tyreCode: "M",
    tyreAge: "3L",
    gap: "+9.104",
    intervalAhead: "+1.182",
    intervalBehind: "+0.604",
    gapTarget: "+0.08",
    delta: "+0.08",
    fuel: "-0.2",
    brake: "Watch",
    ers: "72%",
    track: "Dry",
    sector: "S3",
    pitWindow: "Lap 16-20",
    stint: "Stint 1 / lap 3",
    lapTime: "1:32.772",
    note: "Brake temperature marker moved to watch state."
  },
  {
    lap: 4,
    position: "P04",
    tyre: "Hard",
    tyreCode: "H",
    tyreAge: "1L",
    gap: "+11.938",
    intervalAhead: "+1.906",
    intervalBehind: "+0.814",
    gapTarget: "+0.31",
    delta: "+0.31",
    fuel: "Target",
    brake: "Stable",
    ers: "69%",
    track: "Dry",
    sector: "S1",
    pitWindow: "Lap 16-20",
    stint: "Stint 2 / lap 1",
    lapTime: "1:33.204",
    note: "Sample stint switches to hard tyre after pit window."
  },
  {
    lap: 5,
    position: "P04",
    tyre: "Hard",
    tyreCode: "H",
    tyreAge: "2L",
    gap: "+12.152",
    intervalAhead: "+1.782",
    intervalBehind: "+0.728",
    gapTarget: "-0.02",
    delta: "-0.02",
    fuel: "Target",
    brake: "Stable",
    ers: "71%",
    track: "Dry",
    sector: "S2",
    pitWindow: "Lap 16-20",
    stint: "Stint 2 / lap 2",
    lapTime: "1:32.984",
    note: "Pace returns to target range in the sample frame."
  },
  {
    lap: 6,
    position: "P04",
    tyre: "Hard",
    tyreCode: "H",
    tyreAge: "3L",
    gap: "+12.460",
    intervalAhead: "+1.734",
    intervalBehind: "+0.692",
    gapTarget: "+0.10",
    delta: "+0.10",
    fuel: "+0.1",
    brake: "Stable",
    ers: "73%",
    track: "Dry",
    sector: "S3",
    pitWindow: "Lap 16-20",
    stint: "Stint 2 / lap 3",
    lapTime: "1:33.011",
    note: "Sample run completes the first block of frames."
  }
];

export const leaderboardRows = [
  {
    position: 1,
    driverId: "reference",
    car: "REF",
    driver: "Reference car",
    team: "Local sample",
    frames: [
      { gap: "Leader", interval: "-", intervalBehind: "+3.912", lap: "1:31.982", tyre: "M", tyreAge: "6L", status: "Running" },
      { gap: "Leader", interval: "-", intervalBehind: "+4.118", lap: "1:31.944", tyre: "M", tyreAge: "7L", status: "Running" },
      { gap: "Leader", interval: "-", intervalBehind: "+4.304", lap: "1:32.104", tyre: "M", tyreAge: "8L", status: "Running" },
      { gap: "Leader", interval: "-", intervalBehind: "+5.820", lap: "1:32.650", tyre: "H", tyreAge: "1L", status: "Running" },
      { gap: "Leader", interval: "-", intervalBehind: "+5.966", lap: "1:32.510", tyre: "H", tyreAge: "2L", status: "Running" },
      { gap: "Leader", interval: "-", intervalBehind: "+6.140", lap: "1:32.566", tyre: "H", tyreAge: "3L", status: "Running" }
    ]
  },
  {
    position: 2,
    driverId: "sample-2",
    car: "CAR 2",
    driver: "Sample car 2",
    team: "Local sample",
    frames: [
      { gap: "+3.912", interval: "+3.912", intervalBehind: "+2.196", lap: "1:32.284", tyre: "M", tyreAge: "5L", status: "Running" },
      { gap: "+4.118", interval: "+4.118", intervalBehind: "+2.314", lap: "1:32.301", tyre: "M", tyreAge: "6L", status: "Running" },
      { gap: "+4.304", interval: "+4.304", intervalBehind: "+2.468", lap: "1:32.482", tyre: "M", tyreAge: "7L", status: "Running" },
      { gap: "+5.820", interval: "+5.820", intervalBehind: "+2.712", lap: "1:33.004", tyre: "H", tyreAge: "1L", status: "Running" },
      { gap: "+5.966", interval: "+5.966", intervalBehind: "+2.746", lap: "1:32.818", tyre: "H", tyreAge: "2L", status: "Running" },
      { gap: "+6.140", interval: "+6.140", intervalBehind: "+2.586", lap: "1:32.845", tyre: "H", tyreAge: "3L", status: "Running" }
    ]
  },
  {
    position: 3,
    driverId: "sample-3",
    car: "CAR 3",
    driver: "Sample car 3",
    team: "Local sample",
    frames: [
      { gap: "+6.108", interval: "+2.196", intervalBehind: "+2.312", lap: "1:32.508", tyre: "M", tyreAge: "4L", status: "Running" },
      { gap: "+6.432", interval: "+2.314", intervalBehind: "+2.410", lap: "1:32.677", tyre: "M", tyreAge: "5L", status: "Running" },
      { gap: "+6.772", interval: "+2.468", intervalBehind: "+2.332", lap: "1:32.824", tyre: "M", tyreAge: "6L", status: "Running" },
      { gap: "+8.532", interval: "+2.712", intervalBehind: "+3.406", lap: "1:33.442", tyre: "H", tyreAge: "1L", status: "Running" },
      { gap: "+8.712", interval: "+2.746", intervalBehind: "+3.440", lap: "1:33.188", tyre: "H", tyreAge: "2L", status: "Running" },
      { gap: "+8.726", interval: "+2.586", intervalBehind: "+3.734", lap: "1:32.958", tyre: "H", tyreAge: "3L", status: "Running" }
    ]
  },
  {
    position: 4,
    driverId: "car-a",
    car: "MAS",
    driver: "Felipe Massa",
    team: "Selected sample",
    frames: [
      { gap: "+8.420", interval: "+2.312", intervalBehind: "+0.642", lap: "1:32.618", tyre: "M", tyreAge: "1L", status: "Running" },
      { gap: "+8.842", interval: "+2.410", intervalBehind: "+0.758", lap: "1:32.431", tyre: "M", tyreAge: "2L", status: "Running" },
      { gap: "+9.104", interval: "+2.332", intervalBehind: "+0.604", lap: "1:32.772", tyre: "M", tyreAge: "3L", status: "Brake watch" },
      { gap: "+11.938", interval: "+3.406", intervalBehind: "+0.814", lap: "1:33.204", tyre: "H", tyreAge: "1L", status: "Running" },
      { gap: "+12.152", interval: "+3.440", intervalBehind: "+0.728", lap: "1:32.984", tyre: "H", tyreAge: "2L", status: "Running" },
      { gap: "+12.460", interval: "+3.734", intervalBehind: "+0.692", lap: "1:33.011", tyre: "H", tyreAge: "3L", status: "Running" }
    ]
  },
  {
    position: 5,
    driverId: "car-b",
    car: "ALO",
    driver: "Fernando Alonso",
    team: "Selected sample",
    frames: [
      { gap: "+9.062", interval: "+0.642", intervalBehind: "+1.126", lap: "1:33.104", tyre: "M", tyreAge: "1L", status: "Running" },
      { gap: "+9.600", interval: "+0.758", intervalBehind: "+1.204", lap: "1:33.022", tyre: "M", tyreAge: "2L", status: "Running" },
      { gap: "+9.708", interval: "+0.604", intervalBehind: "+1.332", lap: "1:32.930", tyre: "M", tyreAge: "3L", status: "Running" },
      { gap: "+12.752", interval: "+0.814", intervalBehind: "+1.544", lap: "1:33.408", tyre: "H", tyreAge: "1L", status: "Running" },
      { gap: "+12.880", interval: "+0.728", intervalBehind: "+1.628", lap: "1:33.112", tyre: "H", tyreAge: "2L", status: "Running" },
      { gap: "+13.152", interval: "+0.692", intervalBehind: "+1.714", lap: "1:33.283", tyre: "H", tyreAge: "3L", status: "Running" }
    ]
  }
];

export const tyreSets = [
  {
    id: "set-m1",
    compound: "Medium",
    code: "M",
    status: "Used",
    age: "3L",
    window: "Opening stint",
    degradation: "0.05 s/lap"
  },
  {
    id: "set-h1",
    compound: "Hard",
    code: "H",
    status: "Planned",
    age: "3L",
    window: "Race stint",
    degradation: "0.03 s/lap"
  },
  {
    id: "set-s1",
    compound: "Soft",
    code: "S",
    status: "Available",
    age: "0L",
    window: "Late stop",
    degradation: "Not sampled"
  }
];

export const timingRows = [
  { car: "MAS", lap: "1:32.618", s1: "29.812", s2: "38.204", s3: "24.602", tyre: "M" },
  { car: "ALO", lap: "1:33.104", s1: "30.044", s2: "38.512", s3: "24.548", tyre: "M" },
  { car: "Reference", lap: "1:32.431", s1: "29.740", s2: "38.118", s3: "24.573", tyre: "M" }
];

export const stintPlan = [
  { stint: "1", laps: "1-3", tyre: "Medium", target: "Build baseline" },
  { stint: "2", laps: "4-6", tyre: "Hard", target: "Hold target pace" },
  { stint: "3", laps: "7+", tyre: "Open", target: "Pending real feed" }
];

export const radioNotes = [
  "Sample note: confirm balance after sector two.",
  "Sample note: watch brake marker on lap three.",
  "Sample note: hard tyre block begins at lap four."
];

export const replayEvents = [
  {
    frame: 0,
    time: "Lap 1",
    title: "Replay start",
    detail: "Medium tyre sample run begins with the selected car in P04."
  },
  {
    frame: 1,
    time: "Lap 2",
    title: "Sector two gain",
    detail: "Sample pace improves against the local target through sector two."
  },
  {
    frame: 2,
    time: "Lap 3",
    title: "Brake watch",
    detail: "Brake marker changes to watch state for the selected car."
  },
  {
    frame: 3,
    time: "Lap 4",
    title: "Hard tyre stint",
    detail: "The sample replay switches to hard tyre after the pit window marker."
  },
  {
    frame: 4,
    time: "Lap 5",
    title: "Target range",
    detail: "Pace returns to target range on the hard tyre sample."
  },
  {
    frame: 5,
    time: "Lap 6",
    title: "Replay block end",
    detail: "The local replay completes the first block of frames."
  }
];

export const replayTrackPositions = [
  { lead: { x: 23, y: 62 }, selected: { x: 18, y: 64 }, chase: { x: 14, y: 67 } },
  { lead: { x: 43, y: 27 }, selected: { x: 37, y: 30 }, chase: { x: 32, y: 33 } },
  { lead: { x: 65, y: 26 }, selected: { x: 58, y: 24 }, chase: { x: 53, y: 23 } },
  { lead: { x: 82, y: 52 }, selected: { x: 77, y: 47 }, chase: { x: 72, y: 43 } },
  { lead: { x: 70, y: 80 }, selected: { x: 62, y: 78 }, chase: { x: 56, y: 75 } },
  { lead: { x: 36, y: 69 }, selected: { x: 30, y: 73 }, chase: { x: 25, y: 76 } }
];
