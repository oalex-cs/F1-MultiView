import {
  drivers,
  historicalReplay,
  leaderboardRows,
  radioNotes,
  replayEvents,
  replaySpeeds,
  replayTrackPositions,
  sampleFrames,
  sessionStatus,
  sessions,
  stintPlan,
  timingRows,
  tyreSets,
  views
} from "./data.js";

const state = {
  activeView: "replay",
  driverId: drivers[0].id,
  sessionId: sessions[0].id,
  frameIndex: 0,
  playing: true,
  speed: 1,
  notes: [...radioNotes]
};

let replayTimer = null;

const elements = {
  viewTabs: document.querySelector("#viewTabs"),
  sessionSelect: document.querySelector("#sessionSelect"),
  driverSelect: document.querySelector("#driverSelect"),
  runToggle: document.querySelector("#runToggle"),
  nextLap: document.querySelector("#nextLap"),
  frameReadout: document.querySelector("#frameReadout"),
  runState: document.querySelector("#runState"),
  viewTitle: document.querySelector("#viewTitle"),
  systemStateText: document.querySelector("#systemStateText"),
  metricsGrid: document.querySelector("#metricsGrid"),
  viewGrid: document.querySelector("#viewGrid")
};

function frame() {
  return sampleFrames[state.frameIndex];
}

function selectedDriverLabel() {
  return drivers.find((driver) => driver.id === state.driverId)?.label ?? "Sample car A";
}

function selectedSessionLabel() {
  return sessions.find((session) => session.id === state.sessionId)?.label ?? "Race";
}

function rowFrame(row) {
  return row.frames[state.frameIndex] ?? row.frames[row.frames.length - 1];
}

function selectedLeaderboardRow() {
  return leaderboardRows.find((row) => row.driverId === state.driverId) ?? leaderboardRows[0];
}

function selectedRaceSnapshot() {
  const current = frame();
  const row = selectedLeaderboardRow();
  const timing = rowFrame(row);

  return {
    ...current,
    driver: row.driver,
    team: row.team,
    car: row.car,
    position: `P${row.position}`,
    gap: timing.gap,
    intervalAhead: timing.interval,
    intervalBehind: timing.intervalBehind,
    lapTime: timing.lap,
    tyreCode: timing.tyre,
    tyreAge: timing.tyreAge,
    rowStatus: timing.status
  };
}

function panelId(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function createButton(label, options = {}) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;

  if (options.pressed !== undefined) {
    button.setAttribute("aria-pressed", String(options.pressed));
  }

  if (options.onClick) {
    button.addEventListener("click", options.onClick);
  }

  return button;
}

function populateSelect(select, items, value) {
  select.textContent = "";

  items.forEach((item) => {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = item.label;
    option.selected = item.id === value;
    select.append(option);
  });
}

function renderTabs() {
  elements.viewTabs.textContent = "";

  views.forEach((view) => {
    const tab = createButton(view.label, {
      pressed: state.activeView === view.id,
      onClick: () => {
        state.activeView = view.id;
        render();
      }
    });
    elements.viewTabs.append(tab);
  });
}

function stopReplayTimer() {
  if (replayTimer) {
    window.clearTimeout(replayTimer);
    replayTimer = null;
  }
}

function scheduleReplayTimer() {
  stopReplayTimer();

  if (!state.playing) {
    return;
  }

  replayTimer = window.setTimeout(() => {
    state.frameIndex = (state.frameIndex + 1) % sampleFrames.length;
    render();
  }, historicalReplay.baseIntervalMs / state.speed);
}

function metric(label, value, meta) {
  return `
    <article class="metric-card">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${meta}</small>
    </article>
  `;
}

function renderMetrics() {
  const current = selectedRaceSnapshot();
  elements.metricsGrid.innerHTML = [
    metric("Position", current.position, selectedDriverLabel()),
    metric("Gap", current.gap, "to leader"),
    metric("Ahead", current.intervalAhead, "interval"),
    metric("Tyre", `${current.tyreCode} ${current.tyreAge}`, current.stint),
    metric("Fuel", current.fuel, "target offset"),
    metric("ERS", current.ers, "available")
  ].join("");
}

function panel(title, body, className = "") {
  const id = panelId(title);

  return `
    <section class="panel ${className}" aria-labelledby="${id}">
      <header class="panel-header">
        <h3 id="${id}">${title}</h3>
      </header>
      ${body}
    </section>
  `;
}

function renderRaceDesk() {
  const current = selectedRaceSnapshot();
  return [
    panel("Leaderboard", leaderboardTable(), "panel-leaderboard"),
    panel("Session status", sessionStatusPanel(current), "panel-compact"),
    panel("Gaps", gapsPanel(current), "panel-gap"),
    panel("Tyres", tyresPanel(current), "panel-tyres"),
    panel("Main cards", mainCards(current), "panel-cards"),
    panel(
      "Circuit reference",
      `
        <div class="map-frame">
          <img src="./src/assets/circuit-reference.svg" alt="Reference circuit shape for the sample session" />
        </div>
      `,
      "panel-map panel-map-small"
    )
  ].join("");
}

function replayProgress() {
  if (sampleFrames.length <= 1) {
    return 0;
  }

  return Math.round((state.frameIndex / (sampleFrames.length - 1)) * 100);
}

function activeReplayEvent() {
  return replayEvents
    .filter((event) => event.frame <= state.frameIndex)
    .at(-1) ?? replayEvents[0];
}

function replayEnginePanel(current) {
  const currentEvent = activeReplayEvent();

  return `
    <div class="replay-console">
      <div class="replay-readout">
        <span>${historicalReplay.title}</span>
        <strong>${currentEvent.time}</strong>
        <small>${currentEvent.title}</small>
      </div>

      <div class="replay-controls" aria-label="Replay controls">
        <button id="replayToggle" type="button">${state.playing ? "Pause" : "Play"}</button>
        <button id="replayBack" type="button">Back</button>
        <button id="replayForward" type="button">Next</button>
      </div>

      <label class="timeline-control" for="replayTimeline">
        <span>Timeline</span>
        <input
          id="replayTimeline"
          type="range"
          min="0"
          max="${sampleFrames.length - 1}"
          value="${state.frameIndex}"
          step="1"
          style="--timeline-progress: ${replayProgress()}%"
        />
      </label>

      <div class="speed-control" role="group" aria-label="Replay speed">
        ${replaySpeeds
          .map(
            (speed) => `
              <button type="button" data-speed="${speed}" aria-pressed="${state.speed === speed}">
                ${speed}x
              </button>
            `
          )
          .join("")}
      </div>
    </div>

    <dl class="replay-facts">
      <div><dt>Venue</dt><dd>${historicalReplay.venue}</dd></div>
      <div><dt>Scope</dt><dd>${historicalReplay.scope}</dd></div>
      <div><dt>Source</dt><dd>${historicalReplay.sourceNote}</dd></div>
      <div><dt>Speed</dt><dd>${state.speed}x</dd></div>
      <div><dt>Lap</dt><dd>${current.lap} / ${sessionStatus.totalLaps}</dd></div>
      <div><dt>Status</dt><dd>${state.playing ? "Playing" : "Paused"}</dd></div>
    </dl>
  `;
}

function replayTrackPanel(current) {
  const positions = replayTrackPositions[state.frameIndex] ?? replayTrackPositions[0];

  return `
    <div class="replay-map">
      <img src="./src/assets/circuit-reference.svg" alt="Reference circuit shape for the sample replay" />
      <span class="car-marker marker-lead" style="--marker-x: ${positions.lead.x}%; --marker-y: ${positions.lead.y}%">
        REF
      </span>
      <span class="car-marker marker-selected" style="--marker-x: ${positions.selected.x}%; --marker-y: ${positions.selected.y}%">
        ${current.car}
      </span>
      <span class="car-marker marker-chase" style="--marker-x: ${positions.chase.x}%; --marker-y: ${positions.chase.y}%">
        ${state.driverId === "car-a" ? "ALO" : "MAS"}
      </span>
    </div>
  `;
}

function replayFramePanel(current) {
  const rows = [
    { label: "Position", value: current.position },
    { label: "Gap", value: current.gap },
    { label: "Interval ahead", value: current.intervalAhead },
    { label: "Lap time", value: current.lapTime },
    { label: "Tyre", value: `${current.tyreCode} ${current.tyreAge}` },
    { label: "ERS", value: current.ers }
  ];

  return `
    <dl class="replay-frame-list">
      ${rows.map((row) => `<div><dt>${row.label}</dt><dd>${row.value}</dd></div>`).join("")}
    </dl>
  `;
}

function replayTimelinePanel() {
  return `
    <div class="timeline-stack">
      ${sampleFrames
        .map((item, index) => {
          const event = replayEvents.find((entry) => entry.frame === index);
          return `
            <button type="button" class="timeline-step" data-frame="${index}" aria-pressed="${index === state.frameIndex}">
              <span>Lap ${item.lap}</span>
              <strong>${item.lapTime}</strong>
              <small>${event?.title ?? item.note}</small>
            </button>
          `;
        })
        .join("")}
    </div>
  `;
}

function replayEventPanel() {
  return `
    <ol class="event-log replay-event-log">
      ${replayEvents
        .map(
          (event) => `
            <li class="${event.frame === state.frameIndex ? "is-current" : ""}">
              <span>${event.time}</span>
              <div>
                <strong>${event.title}</strong>
                <small>${event.detail}</small>
              </div>
            </li>
          `
        )
        .join("")}
    </ol>
  `;
}

function renderReplay() {
  const current = selectedRaceSnapshot();

  return [
    panel("Replay engine", replayEnginePanel(current), "panel-wide panel-replay-engine"),
    panel("Frame data", replayFramePanel(current), "panel-compact"),
    panel("Track position", replayTrackPanel(current), "panel-map panel-replay-map"),
    panel("Race timeline", replayTimelinePanel(), "panel-wide"),
    panel("Replay events", replayEventPanel(), "panel-wide")
  ].join("");
}

function leaderboardTable() {
  return `
    <div class="table-wrap leaderboard-wrap">
      <table class="leaderboard-table">
        <thead>
          <tr>
            <th>Pos</th>
            <th>Car</th>
            <th>Driver</th>
            <th>Gap</th>
            <th>Int</th>
            <th>Last lap</th>
            <th>Tyre</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${leaderboardRows
            .map((row) => {
              const current = rowFrame(row);
              const isSelected = row.driverId === state.driverId;

              return `
                <tr class="leaderboard-row ${isSelected ? "is-selected" : ""}">
                  <td>P${row.position}</td>
                  <td>${row.car}</td>
                  <td>
                    <span class="driver-cell">
                      <strong>${row.driver}</strong>
                      <small>${row.team}</small>
                    </span>
                  </td>
                  <td>${current.gap}</td>
                  <td>${current.interval}</td>
                  <td>${current.lap}</td>
                  <td><span class="tyre-token">${current.tyre}</span> ${current.tyreAge}</td>
                  <td>${current.status}</td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function sessionStatusPanel(current) {
  return `
    <div class="session-status">
      <div class="status-callout">
        <span class="state-cell" aria-hidden="true"></span>
        <div>
          <strong>${sessionStatus.flag}</strong>
          <small>${selectedSessionLabel()} status</small>
        </div>
      </div>
      <dl class="status-list">
        <div><dt>Lap</dt><dd>${current.lap} / ${sessionStatus.totalLaps}</dd></div>
        <div><dt>Driver</dt><dd>${current.driver}</dd></div>
        <div><dt>Track</dt><dd>${sessionStatus.track}</dd></div>
        <div><dt>Sector</dt><dd>${current.sector}</dd></div>
        <div><dt>Pit window</dt><dd>${sessionStatus.pitWindow}</dd></div>
        <div><dt>Safety car</dt><dd>${sessionStatus.safetyCar}</dd></div>
      </dl>
    </div>
  `;
}

function gapFill(value) {
  const numeric = Number(String(value).replace(/[^\d.-]/g, ""));

  if (!Number.isFinite(numeric)) {
    return 8;
  }

  return Math.max(8, Math.min(100, Math.round((numeric / 14) * 100)));
}

function gapsPanel(current) {
  const rows = [
    { label: "Leader", value: current.gap, meta: "gap", width: gapFill(current.gap) },
    { label: "Ahead", value: current.intervalAhead, meta: "interval", width: gapFill(current.intervalAhead) },
    { label: "Behind", value: current.intervalBehind, meta: "interval", width: gapFill(current.intervalBehind) },
    { label: "Target", value: current.gapTarget, meta: "lap delta", width: gapFill(current.gapTarget) }
  ];

  return `
    <div class="gap-stack">
      ${rows
        .map(
          (row) => `
            <div class="gap-row">
              <div>
                <span>${row.label}</span>
                <strong>${row.value}</strong>
              </div>
              <small>${row.meta}</small>
              <span class="gap-bar" aria-hidden="true">
                <span class="gap-fill" style="--gap-fill: ${row.width}%"></span>
              </span>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function tyresPanel(current) {
  return `
    <div class="tyre-grid">
      ${tyreSets
        .map((set) => {
          const isCurrent = set.code === current.tyreCode;
          const status = isCurrent ? "Current" : set.status;
          const age = isCurrent ? current.tyreAge : set.age;

          return `
            <article class="tyre-card ${isCurrent ? "is-current" : ""}">
              <header>
                <span class="tyre-token">${set.code}</span>
                <strong>${set.compound}</strong>
              </header>
              <dl>
                <div><dt>Status</dt><dd>${status}</dd></div>
                <div><dt>Age</dt><dd>${age}</dd></div>
                <div><dt>Window</dt><dd>${set.window}</dd></div>
                <div><dt>Deg</dt><dd>${set.degradation}</dd></div>
              </dl>
            </article>
          `;
        })
        .join("")}
    </div>
  `;
}

function mainCards(current) {
  const cards = [
    { label: "Lap time", value: current.lapTime, meta: `Lap ${current.lap}` },
    { label: "Pace", value: current.delta, meta: "to sample target" },
    { label: "Brake", value: current.brake, meta: current.rowStatus },
    { label: "Stint", value: current.stint, meta: current.pitWindow }
  ];

  return `
    <div class="key-card-grid">
      ${cards
        .map(
          (card) => `
            <article class="key-card">
              <span>${card.label}</span>
              <strong>${card.value}</strong>
              <small>${card.meta}</small>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function timingTable(rows) {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Car</th>
            <th>Lap</th>
            <th>S1</th>
            <th>S2</th>
            <th>S3</th>
            <th>Tyre</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (row) => `
                <tr>
                  <td>${row.car}</td>
                  <td>${row.lap}</td>
                  <td>${row.s1}</td>
                  <td>${row.s2}</td>
                  <td>${row.s3}</td>
                  <td>${row.tyre}</td>
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function stintTable() {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Stint</th>
            <th>Laps</th>
            <th>Tyre</th>
            <th>Target</th>
          </tr>
        </thead>
        <tbody>
          ${stintPlan
            .map(
              (row) => `
                <tr>
                  <td>${row.stint}</td>
                  <td>${row.laps}</td>
                  <td>${row.tyre}</td>
                  <td>${row.target}</td>
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderTiming() {
  return [
    panel("Timing sample", timingTable(timingRows), "panel-wide"),
    panel(
      "Lap frames",
      `
        <div class="lap-stack">
          ${sampleFrames
            .map(
              (item, index) => `
                <button type="button" class="lap-frame" data-frame="${index}" aria-pressed="${index === state.frameIndex}">
                  <span>Lap ${item.lap}</span>
                  <strong>${item.lapTime}</strong>
                  <small>${item.delta}</small>
                </button>
              `
            )
            .join("")}
        </div>
      `,
      "panel-wide"
    )
  ].join("");
}

function renderStrategy() {
  return [
    panel("Stint plan", stintTable(), "panel-wide"),
    panel(
      "Strategy controls",
      `
        <div class="control-grid">
          <label class="field">
            <span>Pit window</span>
            <input type="number" value="4" min="1" max="80" />
          </label>
          <label class="field">
            <span>Fuel offset</span>
            <input type="text" value="${frame().fuel}" />
          </label>
          <label class="field">
            <span>Tyre set</span>
            <select>
              <option>Medium</option>
              <option>Hard</option>
              <option>Open</option>
            </select>
          </label>
        </div>
      `
    )
  ].join("");
}

function renderRadio() {
  return [
    panel(
      "Radio notes",
      `
        <form class="note-form" id="noteForm">
          <label class="field">
            <span>New note</span>
            <input id="noteInput" type="text" placeholder="Add a sample note" />
          </label>
          <button type="submit">Add note</button>
        </form>
        <ol class="event-log">
          ${state.notes.map((note) => `<li><span>Sample</span>${note}</li>`).join("")}
        </ol>
      `,
      "panel-wide"
    )
  ].join("");
}

function renderSetup() {
  return [
    panel(
      "Display setup",
      `
        <div class="control-grid">
          <label class="field">
            <span>Timing precision</span>
            <select>
              <option>Milliseconds</option>
              <option>Tenths</option>
            </select>
          </label>
          <label class="field">
            <span>Brake marker</span>
            <select>
              <option>Watch</option>
              <option>Stable</option>
            </select>
          </label>
          <label class="checkbox-field">
            <input type="checkbox" checked />
            <span>Show sample labels</span>
          </label>
        </div>
      `
    ),
    panel(
      "Project base",
      `
        <dl class="status-list">
          <div><dt>Setup</dt><dd>Static app</dd></div>
          <div><dt>Styles</dt><dd>Industrial anchor</dd></div>
          <div><dt>Data</dt><dd>Local sample</dd></div>
          <div><dt>Next block</dt><dd>Real data model</dd></div>
        </dl>
      `
    )
  ].join("");
}

function renderView() {
  const viewRenderers = {
    race: renderRaceDesk,
    replay: renderReplay,
    timing: renderTiming,
    strategy: renderStrategy,
    radio: renderRadio,
    setup: renderSetup
  };

  elements.viewGrid.innerHTML = viewRenderers[state.activeView]();

  elements.viewGrid.querySelectorAll("[data-frame]").forEach((button) => {
    button.addEventListener("click", () => {
      state.frameIndex = Number(button.dataset.frame);
      render();
    });
  });

  const replayTimeline = elements.viewGrid.querySelector("#replayTimeline");
  if (replayTimeline) {
    replayTimeline.addEventListener("input", (event) => {
      state.frameIndex = Number(event.target.value);
      render();
    });
  }

  const replayToggle = elements.viewGrid.querySelector("#replayToggle");
  if (replayToggle) {
    replayToggle.addEventListener("click", () => {
      state.playing = !state.playing;
      render();
    });
  }

  const replayBack = elements.viewGrid.querySelector("#replayBack");
  if (replayBack) {
    replayBack.addEventListener("click", () => {
      state.frameIndex = (state.frameIndex - 1 + sampleFrames.length) % sampleFrames.length;
      render();
    });
  }

  const replayForward = elements.viewGrid.querySelector("#replayForward");
  if (replayForward) {
    replayForward.addEventListener("click", () => {
      state.frameIndex = (state.frameIndex + 1) % sampleFrames.length;
      render();
    });
  }

  elements.viewGrid.querySelectorAll("[data-speed]").forEach((button) => {
    button.addEventListener("click", () => {
      state.speed = Number(button.dataset.speed);
      render();
    });
  });

  const noteForm = elements.viewGrid.querySelector("#noteForm");
  if (noteForm) {
    noteForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = elements.viewGrid.querySelector("#noteInput");
      const nextNote = input.value.trim();

      if (nextNote.length === 0) {
        return;
      }

      state.notes.unshift(nextNote);
      input.value = "";
      render();
    });
  }
}

function renderShell() {
  const currentView = views.find((view) => view.id === state.activeView);
  elements.viewTitle.textContent = currentView?.label ?? "Race desk";
  elements.frameReadout.textContent = `${String(state.frameIndex + 1).padStart(2, "0")} / ${String(sampleFrames.length).padStart(2, "0")}`;
  elements.runState.textContent = state.playing ? "Playing" : "Paused";
  elements.runToggle.textContent = state.playing ? "Pause" : "Play";
  elements.systemStateText.textContent = state.playing
    ? `${selectedSessionLabel()} sample replay playing at ${state.speed}x`
    : `${selectedSessionLabel()} sample replay paused`;
}

function render() {
  stopReplayTimer();
  renderTabs();
  renderShell();
  renderMetrics();
  renderView();
  scheduleReplayTimer();
}

elements.sessionSelect.addEventListener("change", (event) => {
  state.sessionId = event.target.value;
  render();
});

elements.driverSelect.addEventListener("change", (event) => {
  state.driverId = event.target.value;
  render();
});

elements.runToggle.addEventListener("click", () => {
  state.playing = !state.playing;
  render();
});

elements.nextLap.addEventListener("click", () => {
  state.frameIndex = (state.frameIndex + 1) % sampleFrames.length;
  render();
});

populateSelect(elements.sessionSelect, sessions, state.sessionId);
populateSelect(elements.driverSelect, drivers, state.driverId);
render();
