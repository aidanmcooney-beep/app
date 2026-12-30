// Complete Training, Live Workout Timer, Auto Rest, PR Detection,
// Edit Past Workouts, Multi-Set Lift Progress, Weight vs Strength Overlay,
// Recurring Planet Fitness Plan, and StairMaster Cardio Tracker module.

export function initTrainingModule(deps) {
  const {
    getData,
    saveData,
    renderScore,
    makeId,
    todayKey,
    dateKeyFromDate,
    parseDateKey,
    formatLongDate,
    getMondayDateFromDate,
    getTrainingWeekStats,
    getWeeklyAveragePoints,
    escapeHtml,
    clamp
  } = deps;

  const ACTIVE_WORKOUT_KEY = "dialed-active-workout-v1";
  const AUTO_REST_KEY = "dialed-auto-rest-90";

  const workoutForm = document.querySelector("#workout-form");
  const workoutTitleInput = document.querySelector("#workout-title");
  const workoutDateInput = document.querySelector("#workout-date");
  const workoutDurationInput = document.querySelector("#workout-duration");
  const workoutNotesInput = document.querySelector("#workout-notes");
  const workoutListEl = document.querySelector("#workout-list");
  const weekStripEl = document.querySelector("#training-week-strip");
  const weekBadgeEl = document.querySelector("#training-week-badge");
  const streakValueEl = document.querySelector("#training-streak-value");
  const totalValueEl = document.querySelector("#training-total-value");
  const weeklyGoalInput = document.querySelector("#training-goal-input");
  const planListEl = document.querySelector("#training-plan-list");
  const startFreestyleBtn = document.querySelector("#start-freestyle-button");

  // Live Workout elements
  const liveCard = document.querySelector("#live-workout-card");
  const liveTitleEl = document.querySelector("#live-workout-title");
  const liveEyebrowEl = document.querySelector("#live-workout-eyebrow");
  const liveTimerEl = document.querySelector("#live-timer");
  const livePauseBtn = document.querySelector("#live-pause-button");
  const liveDiscardBtn = document.querySelector("#live-discard-button");
  const liveBlockPanel = document.querySelector("#live-block-panel");
  const liveBlockNameEl = document.querySelector("#live-block-name");
  const liveBlockRemainingEl = document.querySelector("#live-block-remaining");
  const liveBlockFillEl = document.querySelector("#live-block-fill");
  const liveBlockStripEl = document.querySelector("#live-block-strip");
  const liveExerciseListEl = document.querySelector("#live-exercise-list");
  const liveAddExerciseBtn = document.querySelector("#live-add-exercise-button");
  const liveNotesInput = document.querySelector("#live-notes");
  const liveFinishBtn = document.querySelector("#live-finish-button");
  const restButtons = document.querySelectorAll("[data-rest-seconds]");
  const restStopBtn = document.querySelector("#rest-stop-button");
  const restAutoInput = document.querySelector("#rest-auto-90-input");
  const restDisplayEl = document.querySelector("#rest-timer-display");

  // Lift Progress elements
  const liftSelectEl = document.querySelector("#lift-exercise-select");
  const liftMetricButtons = document.querySelectorAll("[data-lift-metric]");
  const liftSummaryEl = document.querySelector("#lift-progress-summary");
  const liftCanvas = document.querySelector("#lift-progress-chart");
  const liftChartContainer = document.querySelector("#lift-chart-container");

  // Weight vs. Strength Overlay elements
  const overlaySelectEl = document.querySelector("#overlay-exercise-select");
  const overlaySummaryEl = document.querySelector("#overlay-summary");
  const overlayCanvas = document.querySelector("#weight-strength-chart");
  const overlayChartContainer = document.querySelector("#overlay-chart-container");
  const overlayLegendNote = document.querySelector("#overlay-legend-note");

  // Edit Workout modal elements
  const editDialog = document.querySelector("#edit-workout-dialog");
  const editForm = document.querySelector("#edit-workout-form");
  const editIdInput = document.querySelector("#edit-workout-id");
  const editTitleInput = document.querySelector("#edit-workout-title");
  const editDateInput = document.querySelector("#edit-workout-date");
  const editDurationInput = document.querySelector("#edit-workout-duration");
  const editNotesInput = document.querySelector("#edit-workout-notes");
  const editExercisesEl = document.querySelector("#edit-workout-exercises");
  const editAddExerciseBtn = document.querySelector("#edit-add-exercise-button");
  const cancelEditBtn = document.querySelector("#cancel-edit-workout");

  // StairMaster Cardio elements
  const cardioForm = document.querySelector("#cardio-form");
  const cardioDateInput = document.querySelector("#cardio-date");
  const cardioLevelInput = document.querySelector("#cardio-level");
  const cardioMinutesInput = document.querySelector("#cardio-minutes");
  const cardioBadgeEl = document.querySelector("#cardio-week-badge");
  const cardioSummaryEl = document.querySelector("#cardio-summary");
  const cardioListEl = document.querySelector("#cardio-list");

  let activeLiftMetric = "weight";
  let liveTickInterval = null;
  let lastBlockIndex = -1;
  let editingExercises = [];

  if (restAutoInput) {
    restAutoInput.checked = localStorage.getItem(AUTO_REST_KEY) === "true";
    restAutoInput.addEventListener("change", () => {
      localStorage.setItem(AUTO_REST_KEY, String(restAutoInput.checked));
    });
  }

  const WEEKLY_WORKOUT_PLAN = [
    {
      dayIndex: 0,
      shortDay: "Mon",
      title: "Upper Body Push + StairMaster",
      duration: 70,
      focus: "Push · Cardio",
      blocks: [
        { label: "Lift (Push)", minutes: 45 },
        { label: "StairMaster", minutes: 20 },
        { label: "Cooldown", minutes: 5 }
      ],
      exercises: [
        { name: "Smith Machine Incline Bench Press", target: "4×8–10", sets: 4, reps: 10 },
        { name: "Seated Dumbbell Shoulder Press", target: "3×10", sets: 3, reps: 10 },
        { name: "Machine Chest Press", target: "3×10–12", sets: 3, reps: 12 },
        { name: "Cable Lateral Raises", target: "3×12–15", sets: 3, reps: 15 },
        { name: "Pec Deck Fly", target: "3×12", sets: 3, reps: 12 },
        { name: "Cable Rope Tricep Pushdowns", target: "3×12–15", sets: 3, reps: 15 }
      ],
      notes: [
        "Lift (45 min) — Planet Fitness:",
        "• Smith Machine Incline Bench Press: 4×8–10",
        "• Seated Dumbbell Shoulder Press: 3×10",
        "• Machine Chest Press: 3×10–12",
        "• Cable Lateral Raises: 3×12–15",
        "• Pec Deck Fly: 3×12",
        "• Cable Rope Tricep Pushdowns: 3×12–15",
        "",
        "Cardio (20 min): StairMaster — steady moderate (Level 5–7)",
        "Cooldown (5 min): Chest & shoulder stretch"
      ].join("\n")
    },
    {
      dayIndex: 1,
      shortDay: "Tue",
      title: "StairMaster Intervals + Yoga",
      duration: 65,
      focus: "Cardio · Yoga",
      blocks: [
        { label: "Warmup", minutes: 5 },
        { label: "StairMaster Intervals", minutes: 25 },
        { label: "Cardio Cooldown", minutes: 5 },
        { label: "Yoga Flow", minutes: 30 }
      ],
      exercises: [],
      notes: [
        "Cardio (35 min): StairMaster intervals",
        "• 5 min warmup (Level 4)",
        "• 25 min alternating 2 min hard (Level 7–8) / 2 min easy (Level 4–5)",
        "• 5 min cooldown (Level 3–4)",
        "",
        "Yoga (30 min): Full-body vinyasa + thoracic & hip mobility"
      ].join("\n")
    },
    {
      dayIndex: 2,
      shortDay: "Wed",
      title: "Upper Body Pull + StairMaster",
      duration: 70,
      focus: "Pull · Cardio",
      blocks: [
        { label: "Lift (Pull)", minutes: 45 },
        { label: "StairMaster", minutes: 20 },
        { label: "Cooldown", minutes: 5 }
      ],
      exercises: [
        { name: "Wide-Grip Lat Pulldown", target: "4×8–10", sets: 4, reps: 10 },
        { name: "Seated Cable Row (Neutral)", target: "3×10–12", sets: 3, reps: 12 },
        { name: "Single-Arm Dumbbell Row", target: "3×10/side", sets: 3, reps: 10 },
        { name: "Cable Face Pulls", target: "3×15", sets: 3, reps: 15 },
        { name: "Reverse Pec Deck", target: "3×12–15", sets: 3, reps: 15 },
        { name: "Dumbbell Alternating Bicep Curls", target: "3×10–12", sets: 3, reps: 12 }
      ],
      notes: [
        "Lift (45 min) — Planet Fitness:",
        "• Wide-Grip Lat Pulldown: 4×8–10",
        "• Seated Cable Row (neutral grip): 3×10–12",
        "• Single-Arm Dumbbell Row: 3×10/side",
        "• Cable Face Pulls: 3×15",
        "• Reverse Pec Deck (rear delts): 3×12–15",
        "• Dumbbell Alternating Bicep Curls: 3×10–12",
        "",
        "Cardio (20 min): StairMaster — steady moderate (Level 5–7)",
        "Cooldown (5 min): Dead hang + lat & bicep stretch"
      ].join("\n")
    },
    {
      dayIndex: 3,
      shortDay: "Thu",
      title: "StairMaster + Core + Yoga",
      duration: 65,
      focus: "Cardio · Yoga",
      blocks: [
        { label: "StairMaster", minutes: 30 },
        { label: "Core", minutes: 10 },
        { label: "Yoga Flow", minutes: 25 }
      ],
      exercises: [
        { name: "Captain's Chair Knee Raises", target: "3×12", sets: 3, reps: 12 },
        { name: "Cable Pallof Press", target: "2×12/side", sets: 2, reps: 12 }
      ],
      notes: [
        "Cardio (30 min): StairMaster — steady climb (Level 5–6)",
        "",
        "Core (10 min): Plank 3×45s, Captain's Chair Knee Raises 3×12, Cable Pallof Press 2×12/side",
        "",
        "Yoga (25 min): Hip flexor, hamstring & lower-back mobility (prep for Leg Day)"
      ].join("\n")
    },
    {
      dayIndex: 4,
      shortDay: "Fri",
      title: "Legs + StairMaster",
      duration: 75,
      focus: "Legs · Cardio",
      blocks: [
        { label: "Lift (Legs)", minutes: 50 },
        { label: "StairMaster", minutes: 20 },
        { label: "Cooldown", minutes: 5 }
      ],
      exercises: [
        { name: "Smith Machine Squat", target: "4×8–10", sets: 4, reps: 10 },
        { name: "Leg Press", target: "3×10–12", sets: 3, reps: 12 },
        { name: "Dumbbell Romanian Deadlift", target: "3×10", sets: 3, reps: 10 },
        { name: "Leg Curl Machine", target: "3×12", sets: 3, reps: 12 },
        { name: "Leg Extension Machine", target: "3×12–15", sets: 3, reps: 15 },
        { name: "Calf Raises", target: "4×15", sets: 4, reps: 15 }
      ],
      notes: [
        "Lift (50 min) — Planet Fitness:",
        "• Smith Machine Squat: 4×8–10",
        "• Leg Press: 3×10–12",
        "• Dumbbell RDL: 3×10",
        "• Leg Curl: 3×12, Leg Extension: 3×12–15, Calf Raises: 4×15",
        "",
        "Cardio (20 min): StairMaster — easy flush (Level 4–5)",
        "Cooldown (5 min): Quad, hamstring & glute stretch"
      ].join("\n")
    },
    {
      dayIndex: 5,
      shortDay: "Sat",
      title: "Upper Push/Pull Supersets + StairMaster",
      duration: 70,
      focus: "Upper · Cardio",
      blocks: [
        { label: "Upper Supersets", minutes: 40 },
        { label: "StairMaster", minutes: 25 },
        { label: "Cooldown", minutes: 5 }
      ],
      exercises: [
        { name: "Incline Dumbbell Press", target: "3×10–12", sets: 3, reps: 12 },
        { name: "Seated Cable Row (Neutral)", target: "3×10–12", sets: 3, reps: 12 },
        { name: "Cable Chest Fly", target: "3×12", sets: 3, reps: 12 },
        { name: "Close-Grip Lat Pulldown", target: "3×12", sets: 3, reps: 12 },
        { name: "Cable Lateral Raises", target: "3×15", sets: 3, reps: 15 },
        { name: "Cable Face Pulls", target: "3×15", sets: 3, reps: 15 }
      ],
      notes: [
        "Lift (40 min — alternating supersets):",
        "• Incline DB Press + Seated Cable Row: 3×10–12",
        "• Cable Chest Fly + Close-Grip Lat Pulldown: 3×12",
        "• DB Lateral Raise + Face Pull: 3×15",
        "• Cable Curl + Overhead Cable Tricep Ext.: 3×12",
        "",
        "Cardio (25 min): StairMaster — Zone 2 steady climb (Level 5–6)"
      ].join("\n")
    },
    {
      dayIndex: 6,
      shortDay: "Sun",
      title: "Easy StairMaster + Restorative Yoga",
      duration: 60,
      focus: "Cardio · Yoga",
      blocks: [
        { label: "StairMaster", minutes: 25 },
        { label: "Restorative Yoga", minutes: 35 }
      ],
      exercises: [],
      notes: [
        "Cardio (25 min): StairMaster — easy recovery pace (Level 4–5)",
        "Yoga (35 min): Deep restorative flow (hips, hamstrings, shoulders, savasana)"
      ].join("\n")
    }
  ];

  function loadActiveSession() {
    try {
      const raw = localStorage.getItem(ACTIVE_WORKOUT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  let activeSession = loadActiveSession();

  function saveActiveSession() {
    if (!activeSession) localStorage.removeItem(ACTIVE_WORKOUT_KEY);
    else localStorage.setItem(ACTIVE_WORKOUT_KEY, JSON.stringify(activeSession));
  }

  function formatTimer(totalSeconds) {
    const secs = Math.max(0, Math.floor(totalSeconds));
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const rem = secs % 60;
    const mm = String(mins).padStart(2, "0");
    const ss = String(rem).padStart(2, "0");
    return hrs > 0 ? `${hrs}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  function getElapsedSeconds(session) {
    if (!session) return 0;
    const baseMs = Number(session.elapsedBeforePauseMs || 0);
    const runningMs = !session.paused && session.segmentStartMs
      ? Math.max(0, Date.now() - session.segmentStartMs)
      : 0;
    return (baseMs + runningMs) / 1000;
  }

  function calcE1rm(weight, reps) {
    const r = Math.max(1, Number(reps || 1));
    return r === 1 ? weight : weight * (1 + r / 30);
  }

  function normalizeSetsDetail(ex) {
    if (Array.isArray(ex?.setsDetail) && ex.setsDetail.length) {
      return ex.setsDetail
        .map((s) => ({
          weight: Number(s?.weight || 0),
          reps: Math.max(1, Number(s?.reps || 1))
        }))
        .filter((s) => Number.isFinite(s.weight) && s.weight > 0);
    }
    const weight = Number(ex?.weight || 0);
    if (!Number.isFinite(weight) || weight <= 0) return [];
    const reps = Math.max(1, Number(ex?.reps || 1));
    const sets = Math.max(1, Number(ex?.sets || 1));
    return Array.from({ length: sets }, () => ({ weight, reps }));
  }

  function formatSetsSummary(setsDetail) {
    if (!Array.isArray(setsDetail) || !setsDetail.length) return "";
    const first = setsDetail[0];
    const allSame = setsDetail.every((s) => s.weight === first.weight && s.reps === first.reps);
    if (allSame) return `${first.weight} lb · ${setsDetail.length}×${first.reps}`;
    return setsDetail.map((s) => `${s.weight}×${s.reps}`).join(", ") + " lb";
  }

  function getExerciseHistoryMap() {
    const data = getData();
    const map = new Map();
    const workouts = Array.isArray(data.workouts) ? data.workouts : [];
    const sortedAsc = [...workouts].sort((a, b) => (a.date || "").localeCompare(b.date || ""));

    sortedAsc.forEach((workout) => {
      if (!Array.isArray(workout.exercises)) return;
      workout.exercises.forEach((ex) => {
        const name = String(ex?.name || "").trim();
        const setsDetail = normalizeSetsDetail(ex);
        if (!name || !setsDetail.length) return;

        const weights = setsDetail.map((s) => s.weight);
        const topWeight = Math.max(...weights);
        const totalReps = setsDetail.reduce((sum, s) => sum + s.reps, 0);
        const volume = setsDetail.reduce((sum, s) => sum + s.weight * s.reps, 0);
        const avgWeight = totalReps > 0 ? volume / totalReps : topWeight;
        const bestE1rm = Math.max(...setsDetail.map((s) => calcE1rm(s.weight, s.reps)));

        if (!map.has(name)) map.set(name, []);
        map.get(name).push({
          date: workout.date || todayKey(),
          setsDetail,
          weight: topWeight,
          avgWeight,
          e1rm: bestE1rm,
          volume,
          setCount: setsDetail.length
        });
      });
    });

    return map;
  }

  function getLastLoggedExercise(name) {
    const entries = getExerciseHistoryMap().get(String(name || "").trim());
    return entries && entries.length ? entries[entries.length - 1] : null;
  }

  function getBestPRForExercise(name) {
    const entries = getExerciseHistoryMap().get(String(name || "").trim());
    if (!entries || !entries.length) return { weight: 0, e1rm: 0 };
    return {
      weight: Math.max(...entries.map((e) => e.weight)),
      e1rm: Math.max(...entries.map((e) => e.e1rm))
    };
  }

  function isSetPR(exName, weight, reps) {
    const w = Number(weight);
    if (!exName || !Number.isFinite(w) || w <= 0) return false;
    const prev = getBestPRForExercise(exName);
    if (prev.weight === 0) return false; // Need prior history to celebrate beating a PR
    const e1rm = calcE1rm(w, reps);
    return w > prev.weight || e1rm > prev.e1rm + 0.5;
  }

  function ensureExerciseSets(ex) {
    if (Array.isArray(ex.setRows) && ex.setRows.length) return ex.setRows;
    const count = Math.max(1, Number(ex.sets || 3));
    const defaultReps = ex.reps ? String(ex.reps) : "10";
    const defaultWeight = ex.weight ? String(ex.weight) : "";
    ex.setRows = Array.from({ length: count }, () => ({
      weight: defaultWeight,
      reps: defaultReps
    }));
    return ex.setRows;
  }

  function startRestTimer(seconds = 90) {
    if (!activeSession) return;
    activeSession.restEndMs = Date.now() + seconds * 1000;
    restButtons.forEach((b) => b.classList.toggle("active", Number(b.dataset.restSeconds) === seconds));
    saveActiveSession();
    updateLiveTimerUI();
  }

  function startWorkoutSession(config) {
    if (activeSession) {
      if (!window.confirm("You already have an active workout timer running. Replace it with this new workout?")) {
        return;
      }
    }

    const exercises = (config.exercises || []).map((ex) => {
      const last = getLastLoggedExercise(ex.name);
      const count = Math.max(1, Number(ex.sets || last?.setCount || 3));
      const setRows = Array.from({ length: count }, (_, idx) => {
        const lastSet = last?.setsDetail?.[idx] || last?.setsDetail?.[last.setsDetail.length - 1];
        return {
          weight: "",
          reps: ex.reps ? String(ex.reps) : (lastSet ? String(lastSet.reps) : "10")
        };
      });

      return { id: `ex-${makeId()}`, name: ex.name, target: ex.target || "", setRows };
    });

    activeSession = {
      title: config.title || "Freestyle Workout",
      date: config.date || todayKey(),
      blocks: Array.isArray(config.blocks) && config.blocks.length
        ? config.blocks
        : [{ label: "Workout", minutes: 60 }],
      exercises,
      notes: "",
      paused: false,
      segmentStartMs: Date.now(),
      elapsedBeforePauseMs: 0,
      restEndMs: null
    };

    lastBlockIndex = 0;
    saveActiveSession();
    renderLiveSession();
    liveCard?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function updateLiveTimerUI() {
    if (!activeSession || !liveCard) return;

    const elapsedSec = getElapsedSeconds(activeSession);
    if (liveTimerEl) liveTimerEl.textContent = formatTimer(elapsedSec);
    if (livePauseBtn) livePauseBtn.textContent = activeSession.paused ? "Resume" : "Pause";
    if (liveEyebrowEl) liveEyebrowEl.textContent = activeSession.paused ? "Paused session" : "Active session";

    const blocks = activeSession.blocks || [];
    let cursorSec = 0;
    let currentIdx = Math.max(0, blocks.length - 1);
    let blockStartSec = 0;
    let blockDurSec = 0;

    for (let i = 0; i < blocks.length; i += 1) {
      const dur = Math.max(60, Number(blocks[i].minutes || 1) * 60);
      if (elapsedSec < cursorSec + dur) {
        currentIdx = i;
        blockStartSec = cursorSec;
        blockDurSec = dur;
        break;
      }
      cursorSec += dur;
      if (i === blocks.length - 1) {
        currentIdx = i;
        blockStartSec = cursorSec - dur;
        blockDurSec = dur;
      }
    }

    if (lastBlockIndex !== -1 && currentIdx > lastBlockIndex) {
      try { navigator.vibrate?.([160, 80, 160]); } catch (_) {}
      liveBlockPanel?.classList.add("block-alert");
      window.setTimeout(() => liveBlockPanel?.classList.remove("block-alert"), 4000);
    }
    lastBlockIndex = currentIdx;

    const activeBlock = blocks[currentIdx];
    const intoBlockSec = Math.max(0, elapsedSec - blockStartSec);
    const remainingSec = Math.max(0, blockDurSec - intoBlockSec);
    const pct = blockDurSec > 0 ? clamp((intoBlockSec / blockDurSec) * 100, 0, 100) : 100;

    if (liveBlockNameEl && activeBlock) {
      liveBlockNameEl.textContent = `Block ${currentIdx + 1}/${blocks.length}: ${activeBlock.label}`;
    }
    if (liveBlockRemainingEl) {
      liveBlockRemainingEl.textContent = remainingSec > 0
        ? `${formatTimer(remainingSec)} left in block`
        : "Block target reached — keep going!";
    }
    if (liveBlockFillEl) liveBlockFillEl.style.width = `${pct.toFixed(1)}%`;

    if (liveBlockStripEl) {
      liveBlockStripEl.innerHTML = blocks.map((block, idx) => {
        const cls = idx < currentIdx ? "is-complete" : (idx === currentIdx ? "is-current" : "");
        return `<span class="live-block-chip ${cls}" role="listitem">${escapeHtml(block.label)} · ${block.minutes}m</span>`;
      }).join("");
    }

    if (activeSession.restEndMs) {
      const restLeft = Math.ceil((activeSession.restEndMs - Date.now()) / 1000);
      if (restLeft > 0) {
        if (restDisplayEl) restDisplayEl.textContent = formatTimer(restLeft);
        if (restStopBtn) restStopBtn.hidden = false;
      } else {
        activeSession.restEndMs = null;
        saveActiveSession();
        if (restDisplayEl) restDisplayEl.textContent = "Go!";
        if (restStopBtn) restStopBtn.hidden = true;
        restButtons.forEach((b) => b.classList.remove("active"));
        try { navigator.vibrate?.([200, 100, 200]); } catch (_) {}
        window.setTimeout(() => {
          if (restDisplayEl && restDisplayEl.textContent === "Go!") restDisplayEl.textContent = "";
        }, 3500);
      }
    } else {
      if (restStopBtn) restStopBtn.hidden = true;
      if (restDisplayEl && restDisplayEl.textContent !== "Go!") restDisplayEl.textContent = "";
    }
  }

  function renderLiveExercises() {
    if (!liveExerciseListEl || !activeSession) return;
    liveExerciseListEl.innerHTML = "";

    if (!activeSession.exercises.length) {
      liveExerciseListEl.innerHTML = `<p class="secondary-text" style="margin: 4px 0; font-size: 13px;">No lifts preloaded for this session. Tap "+ Add exercise" to track per-set weights, or log cardio/yoga in session notes below.</p>`;
      return;
    }

    activeSession.exercises.forEach((ex) => {
      const setRows = ensureExerciseSets(ex);
      const last = getLastLoggedExercise(ex.name);
      const isSetComplete = (s) => Number(s?.weight) > 0;
      const hasPR = () => setRows.some((s) => isSetPR(ex.name, s.weight, s.reps));

      const row = document.createElement("div");
      row.className = `live-exercise-row${setRows.every(isSetComplete) ? " is-done" : ""}`;

      const top = document.createElement("div");
      top.className = "live-exercise-top";

      const titleCol = document.createElement("div");
      titleCol.style.flex = "1";
      titleCol.style.minWidth = "0";

      const prBadge = document.createElement("span");
      prBadge.className = "pr-badge";
      prBadge.textContent = "New PR! 🏆";
      prBadge.hidden = !hasPR();

      if (ex.custom) {
        const nameInput = document.createElement("input");
        nameInput.type = "text";
        nameInput.className = "live-exercise-name-input";
        nameInput.value = ex.name;
        nameInput.placeholder = "Exercise name";
        nameInput.addEventListener("input", () => {
          ex.name = nameInput.value;
          prBadge.hidden = !hasPR();
          saveActiveSession();
        });
        titleCol.appendChild(nameInput);
      } else {
        const titleSpan = document.createElement("div");
        titleSpan.className = "live-exercise-title";
        titleSpan.textContent = ex.name;
        titleSpan.appendChild(prBadge);
        titleCol.appendChild(titleSpan);
      }

      const hintParts = [];
      if (ex.target) hintParts.push(`Target: ${ex.target}`);
      if (last) hintParts.push(`Last: ${formatSetsSummary(last.setsDetail)}`);
      if (hintParts.length) {
        const hint = document.createElement("span");
        hint.className = "live-exercise-hint";
        hint.textContent = hintParts.join(" · ");
        titleCol.appendChild(hint);
      }

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "todo-delete";
      removeBtn.textContent = "×";
      removeBtn.title = "Remove exercise";
      removeBtn.addEventListener("click", () => {
        activeSession.exercises = activeSession.exercises.filter((item) => item.id !== ex.id);
        saveActiveSession();
        renderLiveExercises();
      });

      top.appendChild(titleCol);
      top.appendChild(removeBtn);
      row.appendChild(top);

      const header = document.createElement("div");
      header.className = "live-set-header";
      header.innerHTML = `<span style="text-align:center;">Set</span><span>Weight (lb)</span><span>Reps</span><span></span>`;
      row.appendChild(header);

      const list = document.createElement("div");
      list.className = "live-set-list";

      setRows.forEach((setItem, idx) => {
        const done = isSetComplete(setItem);
        const setRow = document.createElement("div");
        setRow.className = `live-set-row${done ? " is-done" : ""}`;

        const badge = document.createElement("span");
        badge.className = "live-set-badge";
        badge.textContent = done ? `✓ #${idx + 1}` : `#${idx + 1}`;

        const lastSet = last?.setsDetail?.[idx] || last?.setsDetail?.[last.setsDetail.length - 1];

        const weightInput = document.createElement("input");
        weightInput.type = "number";
        weightInput.inputMode = "decimal";
        weightInput.min = "0";
        weightInput.step = "0.5";
        weightInput.placeholder = lastSet ? String(lastSet.weight) : "lb";
        weightInput.value = setItem.weight ?? "";
        weightInput.setAttribute("aria-label", `${ex.name || "Exercise"} set ${idx + 1} weight`);

        let autoRestArmed = !done;
        const refreshStatus = () => {
          const isDone = isSetComplete(setItem);
          setRow.classList.toggle("is-done", isDone);
          const prHit = isSetPR(ex.name, setItem.weight, setItem.reps);
          badge.innerHTML = isDone
            ? `✓ #${idx + 1}${prHit ? '<span class="pr-set-tag">PR</span>' : ""}`
            : `#${idx + 1}`;
          row.classList.toggle("is-done", setRows.every(isSetComplete));
          prBadge.hidden = !hasPR();
        };

        weightInput.addEventListener("input", () => {
          setItem.weight = weightInput.value;
          refreshStatus();
          if (autoRestArmed && isSetComplete(setItem) && restAutoInput?.checked) {
            autoRestArmed = false;
            startRestTimer(90);
          }
          if (!isSetComplete(setItem)) autoRestArmed = true;
          saveActiveSession();
        });

        const repsInput = document.createElement("input");
        repsInput.type = "number";
        repsInput.inputMode = "numeric";
        repsInput.min = "1";
        repsInput.step = "1";
        repsInput.placeholder = lastSet ? String(lastSet.reps) : "reps";
        repsInput.value = setItem.reps ?? "";
        repsInput.setAttribute("aria-label", `${ex.name || "Exercise"} set ${idx + 1} reps`);
        repsInput.addEventListener("input", () => {
          setItem.reps = repsInput.value;
          refreshStatus();
          saveActiveSession();
        });

        const delSetBtn = document.createElement("button");
        delSetBtn.type = "button";
        delSetBtn.className = "live-set-remove";
        delSetBtn.textContent = "×";
        delSetBtn.title = "Remove set";
        delSetBtn.disabled = setRows.length <= 1;
        delSetBtn.addEventListener("click", () => {
          if (setRows.length <= 1) return;
          setRows.splice(idx, 1);
          saveActiveSession();
          renderLiveExercises();
        });

        setRow.appendChild(badge);
        setRow.appendChild(weightInput);
        setRow.appendChild(repsInput);
        setRow.appendChild(delSetBtn);
        list.appendChild(setRow);
        if (done) refreshStatus();
      });

      row.appendChild(list);

      const addSetBtn = document.createElement("button");
      addSetBtn.type = "button";
      addSetBtn.className = "live-add-set-btn";
      addSetBtn.textContent = "+ Add set";
      addSetBtn.addEventListener("click", () => {
        const prev = setRows[setRows.length - 1] || { reps: "10" };
        setRows.push({ weight: "", reps: prev.reps ?? "10" });
        saveActiveSession();
        renderLiveExercises();
      });
      row.appendChild(addSetBtn);

      liveExerciseListEl.appendChild(row);
    });
  }

  function renderLiveSession() {
    if (!liveCard) return;
    if (!activeSession) {
      liveCard.hidden = true;
      if (liveTickInterval) {
        window.clearInterval(liveTickInterval);
        liveTickInterval = null;
      }
      return;
    }

    liveCard.hidden = false;
    if (liveTitleEl) liveTitleEl.textContent = activeSession.title || "Workout";
    if (liveNotesInput) liveNotesInput.value = activeSession.notes || "";

    renderLiveExercises();
    updateLiveTimerUI();

    if (!liveTickInterval) liveTickInterval = window.setInterval(updateLiveTimerUI, 1000);
  }

  livePauseBtn?.addEventListener("click", () => {
    if (!activeSession) return;
    if (activeSession.paused) {
      activeSession.paused = false;
      activeSession.segmentStartMs = Date.now();
    } else {
      activeSession.elapsedBeforePauseMs = Math.round(getElapsedSeconds(activeSession) * 1000);
      activeSession.paused = true;
      activeSession.segmentStartMs = null;
    }
    saveActiveSession();
    updateLiveTimerUI();
  });

  liveDiscardBtn?.addEventListener("click", () => {
    if (!activeSession || !window.confirm("Discard this active workout session and timer?")) return;
    activeSession = null;
    lastBlockIndex = -1;
    saveActiveSession();
    renderLiveSession();
  });

  liveAddExerciseBtn?.addEventListener("click", () => {
    if (!activeSession) return;
    activeSession.exercises.push({
      id: `ex-${makeId()}`,
      name: "",
      target: "",
      custom: true,
      setRows: [
        { weight: "", reps: "10" },
        { weight: "", reps: "10" },
        { weight: "", reps: "10" }
      ]
    });
    saveActiveSession();
    renderLiveExercises();
  });

  liveNotesInput?.addEventListener("input", () => {
    if (!activeSession) return;
    activeSession.notes = liveNotesInput.value;
    saveActiveSession();
  });

  restButtons.forEach((btn) => {
    btn.addEventListener("click", () => startRestTimer(Number(btn.dataset.restSeconds || 60)));
  });

  restStopBtn?.addEventListener("click", () => {
    if (!activeSession) return;
    activeSession.restEndMs = null;
    restButtons.forEach((b) => b.classList.remove("active"));
    if (restDisplayEl) restDisplayEl.textContent = "";
    saveActiveSession();
    updateLiveTimerUI();
  });

  liveFinishBtn?.addEventListener("click", () => {
    if (!activeSession) return;
    const data = getData();
    const elapsedMin = Math.max(1, Math.round(getElapsedSeconds(activeSession) / 60));
    const loggedExercises = (activeSession.exercises || [])
      .map((ex) => {
        const setsDetail = ensureExerciseSets(ex)
          .map((s) => ({
            weight: s.weight === "" ? 0 : Number(s.weight),
            reps: s.reps === "" ? 0 : Number(s.reps)
          }))
          .filter((s) => Number.isFinite(s.weight) && s.weight > 0 && Number.isFinite(s.reps) && s.reps > 0);
        if (!setsDetail.length) return null;
        const topSet = setsDetail.reduce((best, s) => (s.weight > best.weight ? s : best), setsDetail[0]);
        return {
          name: String(ex.name || "").trim(),
          setsDetail,
          weight: topSet.weight,
          reps: topSet.reps,
          sets: setsDetail.length
        };
      })
      .filter((ex) => ex && ex.name);

    data.workouts.push({
      id: `w-${makeId()}`,
      title: activeSession.title || "Workout",
      date: activeSession.date || todayKey(),
      duration: elapsedMin,
      notes: (activeSession.notes || "").trim(),
      exercises: loggedExercises
    });

    activeSession = null;
    lastBlockIndex = -1;
    saveActiveSession();
    saveData();
    renderLiveSession();
    renderTraining();
    renderScore();
  });

  startFreestyleBtn?.addEventListener("click", () => {
    startWorkoutSession({
      title: "Freestyle Workout",
      date: todayKey(),
      blocks: [
        { label: "Warmup", minutes: 5 },
        { label: "Lift", minutes: 40 },
        { label: "StairMaster / Cardio", minutes: 20 },
        { label: "Cooldown", minutes: 5 }
      ],
      exercises: []
    });
  });

  /* --- Edit Past Workout Modal --- */
  function renderEditExercises() {
    if (!editExercisesEl) return;
    editExercisesEl.innerHTML = "";
    editingExercises.forEach((ex, exIdx) => {
      const box = document.createElement("div");
      box.className = "live-exercise-row";

      const top = document.createElement("div");
      top.className = "live-exercise-top";
      const nameInp = document.createElement("input");
      nameInp.type = "text";
      nameInp.className = "live-exercise-name-input";
      nameInp.value = ex.name || "";
      nameInp.placeholder = "Exercise name";
      nameInp.addEventListener("input", () => { ex.name = nameInp.value; });
      const rmBtn = document.createElement("button");
      rmBtn.type = "button";
      rmBtn.className = "todo-delete";
      rmBtn.textContent = "×";
      rmBtn.addEventListener("click", () => {
        editingExercises.splice(exIdx, 1);
        renderEditExercises();
      });
      top.appendChild(nameInp);
      top.appendChild(rmBtn);
      box.appendChild(top);

      const list = document.createElement("div");
      list.className = "live-set-list";
      ex.setsDetail.forEach((s, sIdx) => {
        const sRow = document.createElement("div");
        sRow.className = "live-set-row";
        const badge = document.createElement("span");
        badge.className = "live-set-badge";
        badge.textContent = `#${sIdx + 1}`;
        const wInp = document.createElement("input");
        wInp.type = "number";
        wInp.step = "0.5";
        wInp.min = "0";
        wInp.value = s.weight;
        wInp.addEventListener("input", () => { s.weight = wInp.value; });
        const rInp = document.createElement("input");
        rInp.type = "number";
        rInp.step = "1";
        rInp.min = "1";
        rInp.value = s.reps;
        rInp.addEventListener("input", () => { s.reps = rInp.value; });
        const delS = document.createElement("button");
        delS.type = "button";
        delS.className = "live-set-remove";
        delS.textContent = "×";
        delS.disabled = ex.setsDetail.length <= 1;
        delS.addEventListener("click", () => {
          if (ex.setsDetail.length <= 1) return;
          ex.setsDetail.splice(sIdx, 1);
          renderEditExercises();
        });
        sRow.appendChild(badge);
        sRow.appendChild(wInp);
        sRow.appendChild(rInp);
        sRow.appendChild(delS);
        list.appendChild(sRow);
      });
      box.appendChild(list);

      const addS = document.createElement("button");
      addS.type = "button";
      addS.className = "live-add-set-btn";
      addS.textContent = "+ Add set";
      addS.addEventListener("click", () => {
        const prev = ex.setsDetail[ex.setsDetail.length - 1] || { weight: 0, reps: 10 };
        ex.setsDetail.push({ weight: prev.weight, reps: prev.reps });
        renderEditExercises();
      });
      box.appendChild(addS);

      editExercisesEl.appendChild(box);
    });
  }

  function openEditWorkout(workout) {
    if (!editDialog || !workout) return;
    if (editIdInput) editIdInput.value = workout.id;
    if (editTitleInput) editTitleInput.value = workout.title || "";
    if (editDateInput) editDateInput.value = workout.date || todayKey();
    if (editDurationInput) editDurationInput.value = workout.duration || "";
    if (editNotesInput) editNotesInput.value = workout.notes || "";
    editingExercises = (Array.isArray(workout.exercises) ? workout.exercises : []).map((ex) => ({
      name: ex.name || "",
      setsDetail: normalizeSetsDetail(ex).map((s) => ({ weight: s.weight, reps: s.reps }))
    })).filter((ex) => ex.setsDetail.length);
    renderEditExercises();
    if (!editDialog.open) editDialog.showModal();
  }

  editAddExerciseBtn?.addEventListener("click", () => {
    editingExercises.push({ name: "", setsDetail: [{ weight: "", reps: 10 }] });
    renderEditExercises();
  });

  cancelEditBtn?.addEventListener("click", () => editDialog?.close());

  editForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = getData();
    const id = editIdInput?.value;
    const workout = (data.workouts || []).find((w) => w.id === id);
    if (!workout) return;

    workout.title = editTitleInput?.value.trim() || "Workout";
    workout.date = editDateInput?.value || workout.date || todayKey();
    workout.duration = editDurationInput?.value ? Number(editDurationInput.value) : null;
    workout.notes = editNotesInput?.value.trim() || "";
    workout.exercises = editingExercises
      .map((ex) => {
        const setsDetail = ex.setsDetail
          .map((s) => ({ weight: Number(s.weight || 0), reps: Math.max(1, Number(s.reps || 1)) }))
          .filter((s) => Number.isFinite(s.weight) && s.weight > 0);
        if (!setsDetail.length) return null;
        const top = setsDetail.reduce((b, s) => (s.weight > b.weight ? s : b), setsDetail[0]);
        return {
          name: String(ex.name || "").trim(),
          setsDetail,
          weight: top.weight,
          reps: top.reps,
          sets: setsDetail.length
        };
      })
      .filter((ex) => ex && ex.name);

    saveData();
    editDialog?.close();
    renderTraining();
    renderScore();
  });

  /* --- Lift Progress Chart (Multi-Set Smart Plotting) --- */
  function renderLiftProgressChart() {
    if (!liftSelectEl || !liftSummaryEl || !liftCanvas) return;

    const historyMap = getExerciseHistoryMap();
    const names = [...historyMap.keys()].sort((a, b) => {
      const aLast = historyMap.get(a).slice(-1)[0]?.date || "";
      const bLast = historyMap.get(b).slice(-1)[0]?.date || "";
      return bLast.localeCompare(aLast) || a.localeCompare(b);
    });

    const prevSelection = liftSelectEl.value;
    liftSelectEl.innerHTML = "";

    if (!names.length) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "No lifts yet";
      liftSelectEl.appendChild(opt);
      liftSelectEl.disabled = true;
      liftSummaryEl.innerHTML = `<p class="secondary-text" style="margin: 4px 0 8px;">Start a workout and log your per-set weights to plot top set, rep-weighted avg, estimated 1RM, and volume over time.</p>`;
      if (liftChartContainer) liftChartContainer.hidden = true;
      return;
    }

    liftSelectEl.disabled = false;
    if (liftChartContainer) liftChartContainer.hidden = false;

    names.forEach((name) => {
      const opt = document.createElement("option");
      opt.value = name;
      opt.textContent = name;
      liftSelectEl.appendChild(opt);
    });

    const selected = names.includes(prevSelection) ? prevSelection : names[0];
    liftSelectEl.value = selected;

    const rawEntries = historyMap.get(selected) || [];
    const showSetDots = activeLiftMetric === "weight" || activeLiftMetric === "avg";

    const points = rawEntries.map((entry) => ({
      date: entry.date,
      setsDetail: entry.setsDetail,
      value: activeLiftMetric === "avg"
        ? entry.avgWeight
        : activeLiftMetric === "e1rm"
          ? entry.e1rm
          : activeLiftMetric === "volume"
            ? entry.volume
            : entry.weight
    }));

    const lineValues = points.map((p) => p.value);
    const allYValues = [...lineValues];
    if (showSetDots) points.forEach((p) => p.setsDetail.forEach((s) => allYValues.push(s.weight)));

    const best = Math.max(...lineValues);
    const latest = lineValues[lineValues.length - 1];
    const delta = latest - lineValues[0];
    const latestEntry = rawEntries[rawEntries.length - 1];
    const fmt = (n) => activeLiftMetric === "volume"
      ? `${Math.round(n).toLocaleString()} lb`
      : `${Math.round(n * 10) / 10} lb`;

    liftSummaryEl.innerHTML = `
      <div class="lift-summary-grid">
        <div class="clockin-stat"><strong>${fmt(best)}</strong><small>Best / PR</small></div>
        <div class="clockin-stat"><strong>${fmt(latest)}</strong><small>Latest</small></div>
        <div class="clockin-stat"><strong>${delta >= 0 ? "+" : ""}${fmt(delta)}</strong><small>Change</small></div>
        <div class="clockin-stat"><strong>${points.length}</strong><small>Sessions</small></div>
      </div>
      ${latestEntry ? `<p class="lift-last-sets">Latest sets: <strong>${escapeHtml(formatSetsSummary(latestEntry.setsDetail))}</strong></p>` : ""}
    `;

    let noteEl = document.querySelector("#lift-legend-note");
    if (!noteEl && liftChartContainer?.parentElement) {
      noteEl = document.createElement("div");
      noteEl.id = "lift-legend-note";
      liftChartContainer.insertAdjacentElement("afterend", noteEl);
    }
    if (noteEl) {
      noteEl.innerHTML = showSetDots
        ? `<p class="lift-legend-note">Blue line: session ${activeLiftMetric === "avg" ? "rep-weighted avg" : "top set"} · Faint dots: individual sets · Green dash: PR</p>`
        : `<p class="lift-legend-note">Blue line: session ${activeLiftMetric === "e1rm" ? "best single-set Est. 1RM" : "total volume (Σ weight × reps)"} · Green dash: PR</p>`;
    }

    const isDark = document.documentElement.classList.contains("dark");
    const width = Math.max(260, liftCanvas.clientWidth || 320);
    const height = Math.max(190, liftCanvas.clientHeight || 220);
    const dpr = window.devicePixelRatio || 1;
    liftCanvas.width = Math.round(width * dpr);
    liftCanvas.height = Math.round(height * dpr);

    const ctx = liftCanvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const pad = { top: 20, right: 16, bottom: 32, left: 48 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const minRaw = Math.min(...allYValues);
    const maxRaw = Math.max(...allYValues);
    const span = Math.max(5, maxRaw - minRaw);
    const yMin = Math.max(0, minRaw - span * 0.2);
    const yMax = maxRaw + span * 0.2;

    const xFor = (i) => points.length === 1
      ? pad.left + plotW / 2
      : pad.left + (i / (points.length - 1)) * plotW;
    const yFor = (v) => pad.top + ((yMax - v) / (yMax - yMin)) * plotH;

    ctx.strokeStyle = isDark ? "#2c2c2e" : "#e5e5ea";
    ctx.fillStyle = isDark ? "#98989d" : "#6e6e73";
    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    for (let i = 0; i <= 4; i += 1) {
      const val = yMin + ((yMax - yMin) * i) / 4;
      const y = yFor(val);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(String(Math.round(val)), pad.left - 8, y);
    }

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDark ? "#4cd964" : "#34c759";
    ctx.beginPath();
    ctx.moveTo(pad.left, yFor(best));
    ctx.lineTo(width - pad.right, yFor(best));
    ctx.stroke();
    ctx.restore();

    if (showSetDots) {
      points.forEach((p, idx) => {
        const x = xFor(idx);
        const setWeights = p.setsDetail.map((s) => s.weight);
        const minSet = Math.min(...setWeights);
        const maxSet = Math.max(...setWeights);
        if (maxSet > minSet) {
          ctx.strokeStyle = isDark ? "rgba(94,160,255,0.28)" : "rgba(52,120,246,0.24)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x, yFor(minSet));
          ctx.lineTo(x, yFor(maxSet));
          ctx.stroke();
        }
        setWeights.forEach((sw, sIdx) => {
          const jitter = setWeights.length > 1 ? ((sIdx - (setWeights.length - 1) / 2) * 3) : 0;
          ctx.fillStyle = isDark ? "rgba(152,190,255,0.48)" : "rgba(52,120,246,0.34)";
          ctx.beginPath();
          ctx.arc(x + jitter, yFor(sw), 3, 0, Math.PI * 2);
          ctx.fill();
        });
      });
    }

    ctx.strokeStyle = isDark ? "#5ea0ff" : "#3478f6";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    points.forEach((p, idx) => {
      const x = xFor(idx);
      const y = yFor(p.value);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    points.forEach((p, idx) => {
      const x = xFor(idx);
      const y = yFor(p.value);
      ctx.fillStyle = p.value === best
        ? (isDark ? "#4cd964" : "#34c759")
        : (isDark ? "#5ea0ff" : "#3478f6");
      ctx.beginPath();
      ctx.arc(x, y, 4.5, 0, Math.PI * 2);
      ctx.fill();

      if (points.length <= 6 || idx === 0 || idx === points.length - 1 || idx === Math.floor(points.length / 2)) {
        const parts = p.date.split("-");
        const shortLabel = parts.length === 3 ? `${Number(parts[1])}/${Number(parts[2])}` : p.date;
        ctx.fillStyle = isDark ? "#98989d" : "#6e6e73";
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(shortLabel, x, height - pad.bottom + 8);
      }
    });
  }

  /* --- Weight vs. Strength Dual-Axis Overlay Chart --- */
  function renderWeightStrengthOverlay() {
    if (!overlaySelectEl || !overlaySummaryEl || !overlayCanvas) return;
    const data = getData();
    const historyMap = getExerciseHistoryMap();
    const names = [...historyMap.keys()].sort((a, b) => a.localeCompare(b));
    const weights = Array.isArray(data.weights) ? [...data.weights].sort((a, b) => a.date.localeCompare(b.date)) : [];
    const weeklyWeights = weights.length ? getWeeklyAveragePoints(weights) : [];

    const prev = overlaySelectEl.value;
    overlaySelectEl.innerHTML = "";

    if (!names.length || !weeklyWeights.length) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "Need data";
      overlaySelectEl.appendChild(opt);
      overlaySelectEl.disabled = true;
      overlaySummaryEl.textContent = "Log both body weight (Personal tab) and at least one lift with weights to compare your cut/bulk against strength.";
      if (overlayChartContainer) overlayChartContainer.hidden = true;
      if (overlayLegendNote) overlayLegendNote.hidden = true;
      return;
    }

    overlaySelectEl.disabled = false;
    if (overlayChartContainer) overlayChartContainer.hidden = false;
    if (overlayLegendNote) overlayLegendNote.hidden = false;

    names.forEach((name) => {
      const opt = document.createElement("option");
      opt.value = name;
      opt.textContent = name;
      overlaySelectEl.appendChild(opt);
    });
    const selected = names.includes(prev) ? prev : (names.includes(liftSelectEl?.value) ? liftSelectEl.value : names[0]);
    overlaySelectEl.value = selected;

    const liftEntries = historyMap.get(selected) || [];
    const latestW = weeklyWeights[weeklyWeights.length - 1];
    const latestL = liftEntries[liftEntries.length - 1];
    overlaySummaryEl.textContent = `Latest weekly avg: ${latestW.value.toFixed(1)} lb · ${selected} Est. 1RM: ${Math.round(latestL.e1rm * 10) / 10} lb`;

    const allDates = [...new Set([
      ...weeklyWeights.map((p) => p.date),
      ...liftEntries.map((p) => p.date)
    ])].sort();
    const minMs = parseDateKey(allDates[0]).getTime();
    const maxMs = Math.max(minMs + 86400000, parseDateKey(allDates[allDates.length - 1]).getTime());

    const isDark = document.documentElement.classList.contains("dark");
    const width = Math.max(260, overlayCanvas.clientWidth || 320);
    const height = Math.max(200, overlayCanvas.clientHeight || 220);
    const dpr = window.devicePixelRatio || 1;
    overlayCanvas.width = Math.round(width * dpr);
    overlayCanvas.height = Math.round(height * dpr);
    const ctx = overlayCanvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const pad = { top: 20, right: 48, bottom: 32, left: 48 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const xForDate = (dateStr) => pad.left + ((parseDateKey(dateStr).getTime() - minMs) / (maxMs - minMs)) * plotW;

    const wVals = weeklyWeights.map((p) => p.value);
    const wMin = Math.min(...wVals) - 2;
    const wMax = Math.max(...wVals) + 2;
    const yForW = (v) => pad.top + ((wMax - v) / Math.max(1, wMax - wMin)) * plotH;

    const lVals = liftEntries.map((p) => p.e1rm);
    const lSpan = Math.max(5, Math.max(...lVals) - Math.min(...lVals));
    const lMin = Math.max(0, Math.min(...lVals) - lSpan * 0.2);
    const lMax = Math.max(...lVals) + lSpan * 0.2;
    const yForL = (v) => pad.top + ((lMax - v) / Math.max(1, lMax - lMin)) * plotH;

    ctx.strokeStyle = isDark ? "#2c2c2e" : "#e5e5ea";
    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    for (let i = 0; i <= 4; i += 1) {
      const y = pad.top + (plotH * i) / 4;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();

      ctx.fillStyle = "#ff7a00";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText((wMax - ((wMax - wMin) * i) / 4).toFixed(0), pad.left - 8, y);

      ctx.fillStyle = isDark ? "#5ea0ff" : "#3478f6";
      ctx.textAlign = "left";
      ctx.fillText((lMax - ((lMax - lMin) * i) / 4).toFixed(0), width - pad.right + 8, y);
    }

    // Body weight dashed line (orange)
    ctx.save();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = "#ff7a00";
    ctx.lineWidth = 2;
    ctx.beginPath();
    weeklyWeights.forEach((p, idx) => {
      const x = xForDate(p.date);
      const y = yForW(p.value);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.restore();

    // Est. 1RM solid line (blue)
    ctx.strokeStyle = isDark ? "#5ea0ff" : "#3478f6";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    liftEntries.forEach((p, idx) => {
      const x = xForDate(p.date);
      const y = yForL(p.e1rm);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.fillStyle = isDark ? "#5ea0ff" : "#3478f6";
    liftEntries.forEach((p) => {
      ctx.beginPath();
      ctx.arc(xForDate(p.date), yForL(p.e1rm), 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Date ticks (first & last)
    ctx.fillStyle = isDark ? "#98989d" : "#6e6e73";
    ctx.textBaseline = "top";
    const fmtTick = (ds) => {
      const p = ds.split("-");
      return `${Number(p[1])}/${Number(p[2])}`;
    };
    ctx.textAlign = "left";
    ctx.fillText(fmtTick(allDates[0]), pad.left, height - pad.bottom + 8);
    ctx.textAlign = "right";
    ctx.fillText(fmtTick(allDates[allDates.length - 1]), width - pad.right, height - pad.bottom + 8);
  }

  liftSelectEl?.addEventListener("change", renderLiftProgressChart);
  overlaySelectEl?.addEventListener("change", renderWeightStrengthOverlay);
  liftMetricButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeLiftMetric = btn.dataset.liftMetric || "weight";
      liftMetricButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderLiftProgressChart();
    });
  });

  function getCurrentWeekPlan() {
    const monday = getMondayDateFromDate(new Date());
    return WEEKLY_WORKOUT_PLAN.map((item) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + item.dayIndex);
      const dateStr = dateKeyFromDate(d);
      const dayLabel = new Intl.DateTimeFormat(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric"
      }).format(d);
      return { ...item, date: dateStr, dayLabel };
    });
  }

  function renderPlan(workoutDates) {
    if (!planListEl) return;
    const todayStr = todayKey();
    const weekPlan = getCurrentWeekPlan();
    const rangeEl = document.querySelector("#training-plan-range");
    if (rangeEl && weekPlan.length === 7) {
      const fmtShort = (key) => {
        const dt = parseDateKey(key);
        return dt ? new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(dt) : key;
      };
      rangeEl.textContent = `Planet Fitness · ${fmtShort(weekPlan[0].date)}–${fmtShort(weekPlan[6].date)}`;
    }
    planListEl.innerHTML = "";

    weekPlan.forEach((session) => {
      const done = workoutDates.has(session.date);
      const isToday = session.date === todayStr;

      const card = document.createElement("article");
      card.className = `plan-card${done ? " is-done" : ""}${isToday ? " is-today" : ""}`;

      const info = document.createElement("div");
      const meta = document.createElement("div");
      meta.className = "plan-card-meta";
      meta.innerHTML = `<span class="category-badge">${escapeHtml(session.focus)}</span><span class="todo-date">${escapeHtml(session.dayLabel)} · ${session.duration} min</span>`;
      if (isToday && !done) meta.innerHTML += `<span class="plan-today-tag">Today</span>`;
      if (done) meta.innerHTML += `<span class="plan-done-tag">Completed ✓</span>`;

      const title = document.createElement("strong");
      title.className = "plan-card-title";
      title.textContent = session.title;
      info.appendChild(meta);
      info.appendChild(title);
      card.appendChild(info);

      const details = document.createElement("details");
      details.className = "plan-details";
      if (isToday) details.open = true;
      const summary = document.createElement("summary");
      summary.textContent = "View exercises & blocks";
      const pre = document.createElement("pre");
      pre.className = "plan-notes";
      pre.textContent = session.notes;
      details.appendChild(summary);
      details.appendChild(pre);
      card.appendChild(details);

      const actions = document.createElement("div");
      actions.className = "plan-actions-3";

      const startBtn = document.createElement("button");
      startBtn.type = "button";
      startBtn.className = "primary-button plan-start-btn";
      startBtn.textContent = "Start workout";
      startBtn.addEventListener("click", () => startWorkoutSession(session));

      const loadBtn = document.createElement("button");
      loadBtn.type = "button";
      loadBtn.className = "secondary-button";
      loadBtn.textContent = "Load form";
      loadBtn.addEventListener("click", () => {
        if (workoutTitleInput) workoutTitleInput.value = session.title;
        if (workoutDateInput) workoutDateInput.value = session.date;
        if (workoutDurationInput) workoutDurationInput.value = String(session.duration);
        if (workoutNotesInput) workoutNotesInput.value = session.notes;
        workoutForm?.scrollIntoView({ behavior: "smooth", block: "center" });
        workoutTitleInput?.focus();
      });

      const logBtn = document.createElement("button");
      logBtn.type = "button";
      logBtn.className = "secondary-button";
      logBtn.textContent = done ? "Logged ✓" : "Mark done";
      logBtn.disabled = done;
      logBtn.addEventListener("click", () => {
        if (workoutDates.has(session.date)) return;
        getData().workouts.push({
          id: `w-${makeId()}`,
          title: session.title,
          date: session.date,
          duration: session.duration,
          notes: session.notes,
          exercises: []
        });
        saveData();
        renderTraining();
        renderScore();
      });

      actions.appendChild(startBtn);
      actions.appendChild(loadBtn);
      actions.appendChild(logBtn);
      card.appendChild(actions);
      planListEl.appendChild(card);
    });
  }

  function renderCardio() {
    if (!cardioSummaryEl || !cardioListEl) return;
    const data = getData();
    const logs = Array.isArray(data.cardioLogs) ? data.cardioLogs : [];
    const monday = getMondayDateFromDate(new Date());
    const mondayKey = dateKeyFromDate(monday);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    const sundayKey = dateKeyFromDate(sunday);

    const weekLogs = logs.filter((c) => c.date >= mondayKey && c.date <= sundayKey);
    const weekMin = weekLogs.reduce((sum, c) => sum + Number(c.minutes || 0), 0);
    const avgLvl = logs.length
      ? logs.reduce((sum, c) => sum + Number(c.level || 0), 0) / logs.length
      : 0;
    const bestMin = logs.length ? Math.max(...logs.map((c) => Number(c.minutes || 0))) : 0;

    if (cardioBadgeEl) cardioBadgeEl.textContent = `${weekMin} min this week`;

    cardioSummaryEl.innerHTML = `
      <div class="clockin-stat"><strong>${weekMin}m</strong><small>This week</small></div>
      <div class="clockin-stat"><strong>${avgLvl ? avgLvl.toFixed(1) : "—"}</strong><small>Avg level</small></div>
      <div class="clockin-stat"><strong>${bestMin ? bestMin + "m" : "—"}</strong><small>Best climb</small></div>
    `;

    const recent = [...logs].sort((a, b) => (b.date || "").localeCompare(a.date || "")).slice(0, 6);
    cardioListEl.innerHTML = "";
    recent.forEach((entry) => {
      const row = document.createElement("div");
      row.className = "cardio-row";
      const label = document.createElement("span");
      const dtLabel = /^\d{4}-\d{2}-\d{2}$/.test(entry.date || "") ? formatLongDate(entry.date) : entry.date;
      label.innerHTML = `<strong>Lvl ${escapeHtml(entry.level)}</strong> · ${escapeHtml(entry.minutes)} min <span class="secondary-text">(${escapeHtml(dtLabel)})</span>`;
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "live-set-remove";
      delBtn.textContent = "×";
      delBtn.title = "Delete cardio entry";
      delBtn.addEventListener("click", () => {
        data.cardioLogs = data.cardioLogs.filter((item) => item.id !== entry.id);
        saveData();
        renderCardio();
      });
      row.appendChild(label);
      row.appendChild(delBtn);
      cardioListEl.appendChild(row);
    });
  }

  if (workoutDateInput && !workoutDateInput.value) workoutDateInput.value = todayKey();
  if (cardioDateInput && !cardioDateInput.value) cardioDateInput.value = todayKey();

  weeklyGoalInput?.addEventListener("change", () => {
    const data = getData();
    data.settings = data.settings || {};
    data.settings.weeklyWorkoutGoal = clamp(Number(weeklyGoalInput.value || 4), 1, 7);
    saveData();
    renderTraining();
    renderScore();
  });

  workoutForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = workoutTitleInput?.value.trim();
    if (!title) return;
    getData().workouts.push({
      id: `w-${makeId()}`,
      title,
      date: workoutDateInput?.value || todayKey(),
      duration: workoutDurationInput?.value ? Number(workoutDurationInput.value) : null,
      notes: workoutNotesInput?.value.trim() || "",
      exercises: []
    });
    saveData();
    workoutForm.reset();
    if (workoutDateInput) workoutDateInput.value = todayKey();
    renderTraining();
    renderScore();
  });

  cardioForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const level = Number(cardioLevelInput?.value);
    const minutes = Number(cardioMinutesInput?.value);
    if (!Number.isFinite(level) || level <= 0 || !Number.isFinite(minutes) || minutes <= 0) return;
    const data = getData();
    if (!Array.isArray(data.cardioLogs)) data.cardioLogs = [];
    data.cardioLogs.push({
      id: `c-${makeId()}`,
      date: cardioDateInput?.value || todayKey(),
      level,
      minutes
    });
    saveData();
    cardioForm.reset();
    if (cardioDateInput) cardioDateInput.value = todayKey();
    renderCardio();
  });

  function renderTraining() {
    const data = getData();
    const workouts = Array.isArray(data.workouts) ? data.workouts : [];
    const sorted = [...workouts].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    const stats = getTrainingWeekStats();

    if (weeklyGoalInput) weeklyGoalInput.value = String(stats.weeklyGoal);
    const workoutDates = new Set(workouts.map((w) => w.date));
    renderPlan(workoutDates);

    if (weekStripEl) {
      const monday = getMondayDateFromDate(new Date());
      const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      const todayStr = todayKey();
      weekStripEl.innerHTML = "";
      dayNames.forEach((label, idx) => {
        const d = new Date(monday);
        d.setDate(monday.getDate() + idx);
        const key = dateKeyFromDate(d);
        const done = workoutDates.has(key);
        const cell = document.createElement("div");
        cell.className = `week-day-pill${done ? " done" : ""}${key === todayStr ? " is-today" : ""}`;
        cell.innerHTML = `<span>${label}</span><strong>${done ? "✓" : "–"}</strong>`;
        weekStripEl.appendChild(cell);
      });
    }

    if (weekBadgeEl) weekBadgeEl.textContent = `${stats.weekCount} / ${stats.weeklyGoal} this week`;
    if (streakValueEl) streakValueEl.textContent = `${stats.streak} ${stats.streak === 1 ? "wk" : "wks"}`;
    if (totalValueEl) totalValueEl.textContent = String(stats.total);

    renderLiftProgressChart();
    renderWeightStrengthOverlay();
    renderCardio();

    if (!workoutListEl) return;
    if (!sorted.length) {
      workoutListEl.innerHTML = `<article class="card empty-todo-list">No workouts logged yet. Start one above or add a session on the left.</article>`;
      return;
    }

    workoutListEl.innerHTML = "";
    sorted.forEach((w) => {
      const card = document.createElement("article");
      card.className = "goal-card";

      const top = document.createElement("div");
      top.className = "goal-top-line";

      const titleWrap = document.createElement("div");
      const titleEl = document.createElement("strong");
      titleEl.textContent = w.title || "Workout";
      const metaEl = document.createElement("div");
      metaEl.className = "secondary-text";
      metaEl.style.fontSize = "13px";
      const formattedDate = /^\d{4}-\d{2}-\d{2}$/.test(w.date || "") ? formatLongDate(w.date) : (w.date || "");
      metaEl.textContent = w.duration ? `${formattedDate} · ${w.duration} min` : formattedDate;
      titleWrap.appendChild(titleEl);
      titleWrap.appendChild(metaEl);

      const actionWrap = document.createElement("div");
      actionWrap.className = "workout-history-actions";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "workout-edit-btn";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => openEditWorkout(w));

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "todo-delete";
      delBtn.textContent = "×";
      delBtn.title = "Delete";
      delBtn.addEventListener("click", () => {
        data.workouts = data.workouts.filter((item) => item.id !== w.id);
        saveData();
        renderTraining();
        renderScore();
      });

      actionWrap.appendChild(editBtn);
      actionWrap.appendChild(delBtn);
      top.appendChild(titleWrap);
      top.appendChild(actionWrap);
      card.appendChild(top);

      if (Array.isArray(w.exercises) && w.exercises.length) {
        const pillsWrap = document.createElement("div");
        pillsWrap.className = "workout-exercise-pills";
        w.exercises.forEach((ex) => {
          const setsDetail = normalizeSetsDetail(ex);
          if (!ex?.name || !setsDetail.length) return;
          const pill = document.createElement("span");
          pill.className = "workout-exercise-pill";
          pill.textContent = `${ex.name}: ${formatSetsSummary(setsDetail)}`;
          pillsWrap.appendChild(pill);
        });
        if (pillsWrap.childNodes.length) card.appendChild(pillsWrap);
      }

      if (w.notes) {
        const notesEl = document.createElement("p");
        notesEl.className = "secondary-text";
        notesEl.style.margin = "8px 0 0";
        notesEl.style.whiteSpace = "pre-wrap";
        notesEl.textContent = w.notes;
        card.appendChild(notesEl);
      }

      workoutListEl.appendChild(card);
    });
  }

  window.addEventListener("resize", () => {
    if (document.querySelector('[data-panel="training"]')?.classList.contains("active")) {
      renderLiftProgressChart();
      renderWeightStrengthOverlay();
    }
  });

  renderLiveSession();
  renderTraining();

  return { renderTraining, renderCardio, getCurrentWeekPlan };
}
