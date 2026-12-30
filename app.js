import { BIBLE_PERIODS, BIBLE_READINGS } from "./js/bible-data.js";
import { initCloudSync } from "./js/sync.js";
import { renderWeeklyReview } from "./js/review.js";
import { initTrainingModule } from "./js/training.js";

const STORAGE_KEY = "personal-productivity-v1";
const WEIGHT_SEED_VERSION = 2;

const categories = ["work", "personal", "spiritual", "social"];

const STARTING_WEIGHT_DATA = [
  ["2026-05-17", 187.8], ["2026-05-18", 186.8],
  ["2026-05-19", 184.2], ["2026-05-20", 185.6],
  ["2026-05-21", 186.0], ["2026-05-22", 187.0],
  ["2026-05-23", 187.6], ["2026-05-24", 188.6],
  ["2026-05-25", 189.6], ["2026-05-26", 188.0],
  ["2026-05-27", 188.0], ["2026-05-28", 188.0],
  ["2026-05-29", 189.0], ["2026-05-30", 190.0],
  ["2026-05-31", 190.0], ["2026-06-01", 190.0],
  ["2026-06-02", 190.0], ["2026-06-03", 189.0],
  ["2026-06-04", 189.0], ["2026-06-05", 190.0],
  ["2026-06-06", 190.0], ["2026-06-07", 191.0],
  ["2026-06-13", 189.0], ["2026-07-01", 192.0],
  ["2026-07-06", 191.0], ["2026-07-09", 188.0],
  ["2026-07-18", 190.0], ["2026-07-22", 186.0],
  ["2026-07-25", 188.0], ["2026-07-28", 192.0]
].map(([date, value]) => ({ date, value }));

const STARTING_WEIGHT_GOAL = {
  value: 179.0,
  date: "2026-08-18"
};

function makeId() {
  return globalThis.crypto?.randomUUID?.() ??
    `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function dateKeyFromDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function todayKey() {
  return dateKeyFromDate(new Date());
}

function endOfCurrentMonthKey() {
  const now = new Date();
  return dateKeyFromDate(new Date(now.getFullYear(), now.getMonth() + 1, 0));
}

function createDefaultData() {
  return {
    goals: [],
    schoolAssignments: [],
    emailReminders: {
      enabled: false,
      endpoint: "",
      token: "",
      recipient: "amcooney@asu.edu",
      timeLabel: "8:00 AM Arizona time",
      lastSyncAt: null
    },
    workClockIns: [],
    workSettings: { clockInGoalMinutes: 540 },
    weights: [],
    weightGoal: { ...STARTING_WEIGHT_GOAL },
    weightSeedVersion: 0,
    book: {
      title: "",
      startPage: 0,
      currentPage: 0,
      totalPages: 0,
      startDate: todayKey(),
      deadline: endOfCurrentMonthKey(),
      history: []
    },
    bible: {
      title: "The Bible in a Year with Fr. Mike Schmitz",
      startDay: 163,
      currentDay: 163,
      totalDays: 365,
      startDate: "2026-07-29",
      deadline: "2027-02-10",
      history: [
        { date: "2026-07-29", day: 163 }
      ]
    },
    dailyLogs: {},
    workouts: [],
    cardioLogs: [],
    updatedAt: null,
    settings: { screenTargetMinutes: 120, weeklyWorkoutGoal: 4 }
  };
}

function loadData() {
  const defaults = createDefaultData();
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return defaults;

  try {
    const parsed = JSON.parse(stored);
    const book = {
      ...defaults.book,
      ...(parsed.book || {}),
      history: Array.isArray(parsed.book?.history) ? parsed.book.history : []
    };

    if (book.history.length === 0 && Number(book.currentPage) > 0) {
      book.history.push({ date: todayKey(), page: Number(book.currentPage) });
    }

    const parsedBible = parsed.bible || {};
    const bible = {
      ...defaults.bible,
      ...parsedBible,
      history: Array.isArray(parsedBible.history)
        ? parsedBible.history
        : [...defaults.bible.history]
    };

    return {
      ...defaults,
      ...parsed,
      goals: Array.isArray(parsed.goals) ? parsed.goals : [],
      schoolAssignments:
      Array.isArray(parsed.schoolAssignments)? parsed.schoolAssignments: [],
      emailReminders: {
        ...defaults.emailReminders,
        ...(parsed.emailReminders || {})
      },
      workClockIns: Array.isArray(parsed.workClockIns) ? parsed.workClockIns : [],
      workSettings: { ...defaults.workSettings, ...(parsed.workSettings || {}) },
      weights: Array.isArray(parsed.weights) ? parsed.weights : [],
      weightGoal: { ...defaults.weightGoal, ...(parsed.weightGoal || {}) },
      book,
      bible,
      dailyLogs: parsed.dailyLogs || {},
      workouts: Array.isArray(parsed.workouts) ? parsed.workouts : [],
      cardioLogs: Array.isArray(parsed.cardioLogs) ? parsed.cardioLogs : [],
      updatedAt: parsed.updatedAt || null,
      settings: { ...defaults.settings, ...(parsed.settings || {}) }
    };
  } catch (error) {
    console.error("Could not read saved data:", error);
    return defaults;
  }
}

let data = loadData();

function saveData() {
  data.updatedAt = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.__dialedQueueAutoSync?.();
}

function migrateGoalsToTodos() {
  const existingGoals = Array.isArray(data.goals) ? data.goals : [];

  data.goals = existingGoals
    .filter((goal) =>
      String(goal.title || "").trim().toLowerCase() !==
      "read one book this month"
    )
    .map((goal) => {
      const oldCurrent = Number(goal.current);
      const oldTarget = Number(goal.target);
      const oldGoalWasComplete =
        Number.isFinite(oldCurrent) &&
        Number.isFinite(oldTarget) &&
        oldTarget > 0 &&
        oldCurrent >= oldTarget;

      const completed =
        typeof goal.completed === "boolean"
          ? goal.completed
          : oldGoalWasComplete;

      return {
        id: goal.id || makeId(),
        category: categories.includes(goal.category)
          ? goal.category
          : "personal",
        title: String(goal.title || "Untitled task").trim(),
        deadline: goal.deadline || todayKey(),
        completed,
        completedAt:
          goal.completedAt ||
          (completed ? new Date().toISOString() : null)
      };
    });

  saveData();
}

function migrateWorkClockInData() {
  if (!Array.isArray(data.workClockIns)) {
    data.workClockIns = [];
  }

  data.workClockIns = data.workClockIns
    .filter((entry) =>
      /^\d{4}-\d{2}-\d{2}$/.test(String(entry.date || "")) &&
      Number.isFinite(Number(entry.minutes)) &&
      Number(entry.minutes) >= 0 &&
      Number(entry.minutes) < 1440
    )
    .map((entry) => ({
      date: entry.date,
      minutes: Number(entry.minutes),
      recordedAt: entry.recordedAt || null
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  if (!data.workSettings || typeof data.workSettings !== "object") {
    data.workSettings = {};
  }

  if (!Number.isFinite(Number(data.workSettings.clockInGoalMinutes))) {
    data.workSettings.clockInGoalMinutes = 540;
  }

  saveData();
}

migrateGoalsToTodos();
migrateWorkClockInData();

function seedWeightData() {
  if (!Array.isArray(data.weights)) data.weights = [];

  // Remove invalid values left by earlier graph versions.
  data.weights = data.weights
    .filter((entry) =>
      /^\d{4}-\d{2}-\d{2}$/.test(entry.date) &&
      Number.isFinite(Number(entry.value)) &&
      Number(entry.value) > 0
    )
    .map((entry) => ({ date: entry.date, value: Number(entry.value) }));

  if (data.weightSeedVersion !== WEIGHT_SEED_VERSION) {
    const existingDates = new Set(data.weights.map((entry) => entry.date));
    for (const entry of STARTING_WEIGHT_DATA) {
      if (!existingDates.has(entry.date)) {
        data.weights.push({ ...entry });
      }
    }
    data.weightSeedVersion = WEIGHT_SEED_VERSION;
  }

  data.weights.sort((a, b) => a.date.localeCompare(b.date));

  if (!Number.isFinite(Number(data.weightGoal?.value)) || !data.weightGoal?.date) {
    data.weightGoal = { ...STARTING_WEIGHT_GOAL };
  }

  saveData();
}

seedWeightData();

function clamp(value, minimum, maximum) {
  return Math.min(Math.max(value, minimum), maximum);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function parseDateKey(dateKey) {
  if (!dateKey) return null;
  const parts = dateKey.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const [year, month, day] = parts;
  const result = new Date(year, month - 1, day, 12, 0, 0);
  return Number.isNaN(result.getTime()) ? null : result;
}

function createDateRange(startKey, endKey) {
  const start = parseDateKey(startKey);
  const end = parseDateKey(endKey);
  if (!start || !end || end < start) return [];

  const dates = [];
  const current = new Date(start);
  while (current <= end && dates.length < 2000) {
    dates.push(dateKeyFromDate(current));
    current.setDate(current.getDate() + 1);
  }
  return dates;
}

function latestDateKey(...dateKeys) {
  return dateKeys.filter(Boolean).sort().at(-1);
}

function formatChartDate(dateKey) {
  const date = parseDateKey(dateKey);
  if (!date) return dateKey;
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric"
  }).format(date);
}

function formatLongDate(dateKey) {
  const date = parseDateKey(dateKey);
  if (!date) return dateKey;
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(date);
}

function plannedValueForDate({
  startValue,
  goalValue,
  startDate,
  goalDate,
  currentDate
}) {
  const start = parseDateKey(startDate);
  const goal = parseDateKey(goalDate);
  const current = parseDateKey(currentDate);
  if (!start || !goal || !current) return startValue;

  const totalTime = goal.getTime() - start.getTime();
  if (totalTime <= 0) return goalValue;

  const elapsed = current.getTime() - start.getTime();
  const progress = clamp(elapsed / totalTime, 0, 1);
  return startValue + (goalValue - startValue) * progress;
}

function upsertHistoryEntry(history, entry, valueProperty) {
  const existing = history.find((item) => item.date === entry.date);
  if (existing) existing[valueProperty] = entry[valueProperty];
  else history.push(entry);
  history.sort((a, b) => a.date.localeCompare(b.date));
}

function getWeekStartKey(dateKey) {
  const date = parseDateKey(dateKey);
  if (!date) return null;
  const daysSinceMonday = (date.getDay() + 6) % 7;
  date.setDate(date.getDate() - daysSinceMonday);
  return dateKeyFromDate(date);
}

function getWeeklyAveragePoints(weights) {
  const groups = new Map();

  [...weights]
    .sort((a, b) => a.date.localeCompare(b.date))
    .forEach((entry) => {
      const weekStart = getWeekStartKey(entry.date);
      if (!weekStart) return;
      if (!groups.has(weekStart)) groups.set(weekStart, []);
      groups.get(weekStart).push(entry);
    });

  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([weekStart, entries]) => ({
      weekStart,
      // Put each weekly-average point on the last recorded date in that week.
      date: entries.at(-1).date,
      value: entries.reduce((sum, entry) => sum + Number(entry.value), 0) / entries.length,
      count: entries.length
    }));
}

/* ---------------- Canvas charts ---------------- */

function workTabIsVisible() {
  return document.querySelector('[data-panel="work"]')?.classList.contains("active");
}

function personalTabIsVisible() {
  return document.querySelector('[data-panel="personal"]')?.classList.contains("active");
}

function spiritualTabIsVisible() {
  return document.querySelector('[data-panel="spiritual"]')?.classList.contains("active");
}

function prepareCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(320, Math.round(rect.width || canvas.parentElement?.clientWidth || 600));
  const height = Math.max(260, Math.round(rect.height || canvas.parentElement?.clientHeight || 300));
  const ratio = window.devicePixelRatio || 1;

  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const context = canvas.getContext("2d");
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { context, width, height };
}

function clearChart(selector) {
  const canvas = document.querySelector(selector);
  if (!canvas) return;
  const { context, width, height } = prepareCanvas(canvas);
  context.clearRect(0, 0, width, height);
}

function drawLineChart(canvas, {
  labels,
  datasets,
  title,
  yTitle,
  verticalBands = [],
  valueFormatter = (value) => Number(value).toFixed(1)
}) {
  const { context: ctx, width, height } = prepareCanvas(canvas);
  ctx.clearRect(0, 0, width, height);

  const isDark = document.documentElement.classList.contains("dark");
  const titleColor = isDark ? "#f2f2f7" : "#1c1c1e";
  const legendTextColor = isDark ? "#d1d1d6" : "#4b4b50";
  const axisTextColor = isDark ? "#98989d" : "#6e6e73";
  const gridColor = isDark ? "#2c2c2e" : "#dedee3";

  const isChartNumber = (value) =>
    value !== null &&
    value !== undefined &&
    value !== "" &&
    Number.isFinite(Number(value));

  const allValues = datasets.flatMap((dataset) =>
    dataset.data.filter(isChartNumber).map(Number)
  );

  if (labels.length === 0 || allValues.length === 0) return;

  const colors = ["#78a9ff", "#3478f6", "#ff7a00", "#34c759"];

  // Pre-compute value range & left padding so Y-axis title never overlaps tick labels.
  let minimum = Math.min(...allValues);
  let maximum = Math.max(...allValues);
  const rawRange = Math.max(maximum - minimum, 1);
  const margin = Math.max(rawRange * 0.12, 1);
  minimum -= margin;
  maximum += margin;

  ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
  const sampleLabels = [0, 1, 2, 3, 4].map((step) =>
    valueFormatter(maximum - ((maximum - minimum) * step) / 4)
  );
  const maxLabelW = Math.max(...sampleLabels.map((lbl) => ctx.measureText(lbl).width));
  const leftPad = Math.max(60, Math.ceil(maxLabelW + 34));

  // Pre-wrap legend onto multiple rows so it never clips on 390px mobile screens.
  ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
  const legendRows = [];
  let currentRow = [];
  let rowW = 0;
  const maxLegendW = Math.max(180, width - 28);
  datasets.forEach((dataset, index) => {
    const itemW = 24 + ctx.measureText(dataset.label).width + 16;
    if (currentRow.length > 0 && rowW + itemW > maxLegendW) {
      legendRows.push(currentRow);
      currentRow = [];
      rowW = 0;
    }
    currentRow.push({ dataset, index, itemW });
    rowW += itemW;
  });
  if (currentRow.length) legendRows.push(currentRow);

  const legendStartY = 44;
  const legendRowH = 18;
  const padding = {
    top: legendStartY + legendRows.length * legendRowH + 14,
    right: 20,
    bottom: 50,
    left: leftPad
  };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  const xForIndex = (index) =>
    padding.left + (labels.length === 1 ? plotWidth / 2 : (index / (labels.length - 1)) * plotWidth);

  const yForValue = (value) =>
    padding.top + ((maximum - value) / (maximum - minimum)) * plotHeight;

  if (verticalBands.length > 0 && labels.length > 0) {
    const dayWidth = labels.length > 1
      ? plotWidth / (labels.length - 1)
      : plotWidth;

    verticalBands.forEach((band) => {
      if (!Number.isFinite(band.startIndex) || !Number.isFinite(band.endIndex)) return;
      const startIndex = clamp(band.startIndex, 0, labels.length - 1);
      const endIndex = clamp(band.endIndex, 0, labels.length - 1);
      if (endIndex < startIndex) return;

      let left = Math.max(padding.left, xForIndex(startIndex) - dayWidth / 2);
      let right = Math.min(width - padding.right, xForIndex(endIndex) + dayWidth / 2);
      if (right <= left) return;

      ctx.save();
      ctx.globalAlpha = band.opacity ?? 0.22;
      ctx.fillStyle = band.color;
      ctx.fillRect(left, padding.top, right - left, plotHeight);
      ctx.restore();

      if (band.label && right - left >= 42) {
        ctx.save();
        ctx.fillStyle = band.textColor || titleColor;
        ctx.globalAlpha = 0.78;
        ctx.font = "600 10px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(band.label, left + (right - left) / 2, padding.top + 7, Math.max(36, right - left - 8));
        ctx.restore();
      }
    });
  }

  // Title
  ctx.font = "600 16px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillStyle = titleColor;
  ctx.textAlign = "center";
  ctx.fillText(title, width / 2, 24);

  // Wrapped centered legend
  ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
  legendRows.forEach((row, rIdx) => {
    const totalRowW = row.reduce((sum, item) => sum + item.itemW, 0) - 16;
    let legendX = Math.max(14, (width - totalRowW) / 2);
    const y = legendStartY + rIdx * legendRowH;
    row.forEach(({ dataset, index, itemW }) => {
      const color = dataset.color || colors[index % colors.length];
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2;
      ctx.setLineDash(dataset.dash || []);
      ctx.beginPath();
      ctx.moveTo(legendX, y);
      ctx.lineTo(legendX + 18, y);
      ctx.stroke();
      ctx.setLineDash([]);
      if ((dataset.pointRadius ?? 0) > 0) {
        ctx.beginPath();
        ctx.arc(legendX + 9, y, Math.min(dataset.pointRadius, 3), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = legendTextColor;
      ctx.textAlign = "left";
      ctx.fillText(dataset.label, legendX + 24, y + 4);
      legendX += itemW;
    });
  });

  // Grid & deduplicated Y labels
  ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
  const seenYLabels = new Set();
  for (let step = 0; step <= 4; step += 1) {
    const value = maximum - ((maximum - minimum) * step) / 4;
    const label = valueFormatter(value);
    const y = padding.top + (plotHeight * step) / 4;
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
    if (!seenYLabels.has(label)) {
      seenYLabels.add(label);
      ctx.fillStyle = axisTextColor;
      ctx.textAlign = "right";
      ctx.fillText(label, padding.left - 8, y + 4);
    }
  }

  // X labels
  const tickCount = Math.min(5, labels.length);
  for (let tick = 0; tick < tickCount; tick += 1) {
    const index = Math.round((tick / Math.max(tickCount - 1, 1)) * (labels.length - 1));
    ctx.fillStyle = axisTextColor;
    ctx.textAlign = "center";
    ctx.fillText(formatChartDate(labels[index]), xForIndex(index), height - 22);
  }

  // Y-axis title positioned cleanly away from tick labels
  ctx.save();
  ctx.translate(13, padding.top + plotHeight / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = axisTextColor;
  ctx.textAlign = "center";
  ctx.fillText(yTitle, 0, 0);
  ctx.restore();

  datasets.forEach((dataset, datasetIndex) => {
    const color = dataset.color || colors[datasetIndex % colors.length];
    const points = dataset.data.map((value, index) => ({
      index,
      value: isChartNumber(value) ? Number(value) : null
    }));

    if (dataset.showLine !== false) {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = dataset.lineWidth ?? 2;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.setLineDash(dataset.dash || []);

      let started = false;
      points.forEach((point) => {
        if (point.value === null) return;
        const x = xForIndex(point.index);
        const y = yForValue(point.value);
        if (!started) {
          ctx.moveTo(x, y);
          started = true;
        } else {
          ctx.lineTo(x, y);
        }
      });
      ctx.stroke();
      ctx.setLineDash([]);
    }

    const radius = dataset.pointRadius ?? 0;
    if (radius > 0) {
      ctx.fillStyle = color;
      points.forEach((point) => {
        if (point.value === null) return;
        ctx.beginPath();
        ctx.arc(xForIndex(point.index), yForValue(point.value), radius, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  });
}

/* ---------------- Tabs ---------------- */

const TAB_TITLES = {
  home: "Home",
  tasks: "Tasks",
  work: "Work",
  personal: "Personal",
  training: "Training",
  spiritual: "Faith"
};

const CATEGORY_LABELS = {
  work: "Work",
  personal: "Personal",
  spiritual: "Faith",
  social: "Social"
};

let activeTaskFilter = "all";

const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");
const pageTitle = document.querySelector("#page-title");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedTab = button.dataset.tab;

    tabButtons.forEach((item) => {
      item.classList.toggle("active", item.dataset.tab === selectedTab);
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.panel === selectedTab);
    });

    if (pageTitle) {
      pageTitle.textContent =
        TAB_TITLES[selectedTab] ||
        (selectedTab[0].toUpperCase() + selectedTab.slice(1));
    }

    if (selectedTab === "home") {
      window.setTimeout(() => window.__dialedResizeMorningGlory?.(), 0);
    }

    if (selectedTab === "tasks") {
      renderGoals();
    }

    if (selectedTab === "work") {
      window.setTimeout(renderWorkClockInChart, 0);
    }

    if (selectedTab === "personal") {
      window.setTimeout(() => {
        renderWeightChart();
        renderBookChart();
      }, 0);
    }

    if (selectedTab === "training") {
      window.__dialedRenderTraining?.();
    }

    if (selectedTab === "spiritual") {
      window.setTimeout(renderBibleChart, 0);
    }
  });
});

/* ---------------- Goals / To-do lists ---------------- */

const goalDialog = document.querySelector("#goal-dialog");
const goalForm = document.querySelector("#goal-form");
const goalCategoryHidden = document.querySelector("#goal-category");
const goalCategorySelect = document.querySelector("#goal-category-select");
const taskFilterPills = document.querySelectorAll("#task-filter-pills .filter-pill");

taskFilterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    activeTaskFilter = pill.dataset.filter || "all";
    taskFilterPills.forEach((item) => {
      const isActive = item === pill;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });
    renderGoals();
  });
});

goalCategorySelect?.addEventListener("change", () => {
  if (goalCategoryHidden) goalCategoryHidden.value = goalCategorySelect.value;
});

function openGoalDialog(defaultCategory) {
  if (!goalForm || !goalDialog) return;

  goalForm.reset();

  const resolvedCategory = categories.includes(defaultCategory)
    ? defaultCategory
    : "work";

  if (goalCategorySelect) goalCategorySelect.value = resolvedCategory;
  if (goalCategoryHidden) goalCategoryHidden.value = resolvedCategory;

  const deadlineInput = document.querySelector("#goal-deadline");
  if (deadlineInput) deadlineInput.value = todayKey();

  if (!goalDialog.open) {
    goalDialog.showModal();
  }

  window.setTimeout(() => {
    document.querySelector("#goal-title")?.focus();
  }, 0);
}

document.querySelectorAll(".add-goal-button").forEach((button) => {
  button.addEventListener("click", () => {
    const requested =
      button.dataset.category ||
      (activeTaskFilter === "all" ? "work" : activeTaskFilter);
    openGoalDialog(requested);
  });
});

document.querySelector("#cancel-goal")?.addEventListener("click", () => {
  goalDialog?.close();
});

goalForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const category =
    goalCategorySelect?.value ||
    goalCategoryHidden?.value ||
    "work";
  const title = document.querySelector("#goal-title")?.value.trim() || "";
  const deadline = document.querySelector("#goal-deadline")?.value || "";

  if (!categories.includes(category) || !title || !deadline) return;

  data.goals.push({
    id: makeId(),
    category,
    title,
    deadline,
    completed: false,
    completedAt: null
  });

  saveData();
  goalDialog?.close();
  renderGoals();
  renderScore();
});

function toggleGoal(goalId) {
  const goal = data.goals.find((item) => item.id === goalId);
  if (!goal) return;

  goal.completed = !goal.completed;
  goal.completedAt = goal.completed ? new Date().toISOString() : null;

  saveData();
  renderGoals();
  renderScore();
}

function removeGoal(goalId) {
  data.goals = data.goals.filter((item) => item.id !== goalId);
  saveData();
  renderGoals();
  renderScore();
}

function getGoalDueState(goal) {
  if (goal.completed) {
    return { className: "todo-completed", label: "Completed" };
  }

  const daysRemaining = daysBetween(todayKey(), goal.deadline);

  if (daysRemaining < 0) {
    const overdueDays = Math.abs(daysRemaining);
    return {
      className: "todo-overdue",
      label: `${overdueDays} ${overdueDays === 1 ? "day" : "days"} overdue`
    };
  }

  if (daysRemaining === 0) {
    return { className: "todo-today", label: "Due today" };
  }

  if (daysRemaining === 1) {
    return { className: "todo-soon", label: "Due tomorrow" };
  }

  if (daysRemaining <= 3) {
    return { className: "todo-soon", label: `${daysRemaining} days left` };
  }

  if (daysRemaining <= 7) {
    return { className: "todo-week", label: `${daysRemaining} days left` };
  }

  return { className: "todo-later", label: `${daysRemaining} days left` };
}

function buildGoalCardHtml(goal) {
  const state = getGoalDueState(goal);
  const categoryLabel = CATEGORY_LABELS[goal.category] || goal.category;

  return `
    <article class="todo-card ${state.className}">
      <button
        class="todo-toggle"
        data-toggle-goal="${escapeHtml(goal.id)}"
        type="button"
        aria-pressed="${goal.completed}"
        aria-label="${goal.completed ? "Mark incomplete" : "Mark complete"}: ${escapeHtml(goal.title)}"
      >
        <span class="todo-check" aria-hidden="true">
          ${goal.completed ? "✓" : ""}
        </span>

        <span class="todo-copy">
          <strong class="todo-title">${escapeHtml(goal.title)}</strong>

          <span class="todo-details">
            <span class="category-badge">${escapeHtml(categoryLabel)}</span>

            <span class="todo-date">
              Due ${escapeHtml(formatLongDate(goal.deadline))}
            </span>

            <span class="todo-badge">${escapeHtml(state.label)}</span>
          </span>
        </span>
      </button>

      <button
        class="todo-delete"
        data-delete-goal="${escapeHtml(goal.id)}"
        type="button"
        aria-label="Delete ${escapeHtml(goal.title)}"
        title="Delete"
      >
        ×
      </button>
    </article>
  `;
}

function sortGoals(list) {
  return [...list].sort((a, b) => {
    if (Boolean(a.completed) !== Boolean(b.completed)) {
      return Number(Boolean(a.completed)) - Number(Boolean(b.completed));
    }

    const dateComparison = String(a.deadline || "").localeCompare(String(b.deadline || ""));
    return dateComparison !== 0
      ? dateComparison
      : String(a.title || "").localeCompare(String(b.title || ""));
  });
}

function renderGoals() {
  const allGoals = Array.isArray(data.goals) ? data.goals : [];

  const unifiedContainer = document.querySelector("#unified-goals");
  if (unifiedContainer) {
    const filtered = activeTaskFilter === "all"
      ? allGoals
      : allGoals.filter((goal) => goal.category === activeTaskFilter);
    const sorted = sortGoals(filtered);

    if (sorted.length === 0) {
      const label = activeTaskFilter === "all"
        ? "No to-dos yet. Click \"Add to-do\" to create one."
        : `No ${CATEGORY_LABELS[activeTaskFilter] || activeTaskFilter} to-dos yet.`;
      unifiedContainer.innerHTML = `
        <article class="card empty-todo-list">
          ${escapeHtml(label)}
        </article>
      `;
    } else {
      unifiedContainer.innerHTML = sorted.map(buildGoalCardHtml).join("");
    }
  }

  document.querySelectorAll("[data-toggle-goal]").forEach((button) => {
    button.addEventListener("click", () => {
      toggleGoal(button.dataset.toggleGoal);
    });
  });

  document.querySelectorAll("[data-delete-goal]").forEach((button) => {
    button.addEventListener("click", () => {
      removeGoal(button.dataset.deleteGoal);
    });
  });
}

/* ---------------- Work clock-in tracker ---------------- */

const clockInButton = document.querySelector("#clock-in-button");

function clockMinutesFromDate(date) {
  return date.getHours() * 60 + date.getMinutes();
}

function clockMinutesToLabel(minutes) {
  if (!Number.isFinite(Number(minutes))) return "-";

  const safeMinutes = Math.round(clamp(Number(minutes), 0, 1439));
  const hour = Math.floor(safeMinutes / 60);
  const minute = safeMinutes % 60;
  const date = new Date(2000, 0, 1, hour, minute);

  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit"
  }).format(date);
}

function formatClockDifference(difference) {
  const roundedDifference = Math.round(difference);

  if (roundedDifference === 0) return "On time";

  const amount = Math.abs(roundedDifference);
  return `${amount} ${amount === 1 ? "minute" : "minutes"} ${
    roundedDifference < 0 ? "early" : "late"
  }`;
}

function averageNumbers(values) {
  if (values.length === 0) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function isWorkday(date = new Date()) {
  const weekday = date.getDay();
  return weekday >= 1 && weekday <= 5;
}

function getCurrentWeekDateKeys(anchorDateKey = todayKey()) {
  const anchor = parseDateKey(anchorDateKey);
  if (!anchor) return [];

  const daysSinceMonday = (anchor.getDay() + 6) % 7;
  anchor.setDate(anchor.getDate() - daysSinceMonday);

  const workdayKeys = [];

  for (let dayIndex = 0; dayIndex < 5; dayIndex += 1) {
    const date = new Date(anchor);
    date.setDate(anchor.getDate() + dayIndex);
    workdayKeys.push(dateKeyFromDate(date));
  }

  return workdayKeys;
}

function getCurrentWeekClockIns() {
  const weekDates = new Set(getCurrentWeekDateKeys());

  return data.workClockIns
    .filter((entry) => weekDates.has(entry.date))
    .sort((a, b) => a.date.localeCompare(b.date));
}

function saveClockInNow() {
  const now = new Date();

  if (!isWorkday(now)) {
    alert("Clock-ins are only tracked Monday through Friday.");
    return;
  }

  const date = todayKey();
  const minutes = clockMinutesFromDate(now);
  const existingEntry = data.workClockIns.find((entry) => entry.date === date);

  if (existingEntry) {
    const shouldReplace = window.confirm(
      `Today's clock-in is currently ${clockMinutesToLabel(existingEntry.minutes)}. ` +
      `Replace it with ${clockMinutesToLabel(minutes)}?`
    );

    if (!shouldReplace) return;

    existingEntry.minutes = minutes;
    existingEntry.recordedAt = now.toISOString();
  } else {
    data.workClockIns.push({
      date,
      minutes,
      recordedAt: now.toISOString()
    });
  }

  data.workClockIns.sort((a, b) => a.date.localeCompare(b.date));
  saveData();
  renderWorkClockIn();
}

function renderWorkClockIn() {
  const todayMessage = document.querySelector("#clock-in-today");
  const summary = document.querySelector("#clock-in-summary");

  if (!todayMessage || !summary) return;

  const goalMinutes = Number(data.workSettings.clockInGoalMinutes);
  const todayEntry = data.workClockIns.find((entry) => entry.date === todayKey());

  if (todayEntry) {
    const todayDifference = todayEntry.minutes - goalMinutes;

    todayMessage.innerHTML = `
      Clocked in today at
      <strong>${clockMinutesToLabel(todayEntry.minutes)}</strong>
      — ${escapeHtml(formatClockDifference(todayDifference))}.
    `;

    if (clockInButton) clockInButton.textContent = "Update time";
  } else {
    todayMessage.textContent = isWorkday()
      ? "You have not clocked in today."
      : "Clock-ins are tracked Monday through Friday.";

    if (clockInButton) clockInButton.textContent = "Clock in";
  }

  const weekEntries = getCurrentWeekClockIns();

  if (weekEntries.length === 0) {
    summary.innerHTML = `
      <p class="secondary-text">
        No Monday–Friday clock-in times have been recorded this week.
        The red line shows your 9:00 AM goal.
      </p>
    `;

    renderWorkClockInChart();
    return;
  }

  const differences = weekEntries.map((entry) => entry.minutes - goalMinutes);
  const earlyEntries = differences.filter((difference) => difference < 0);
  const onTimeEntries = differences.filter((difference) => difference === 0);
  const lateEntries = differences.filter((difference) => difference > 0);
  const earlyOrOnTimeCount = earlyEntries.length + onTimeEntries.length;
  const averageEarly = averageNumbers(earlyEntries.map(Math.abs));
  const averageLate = averageNumbers(lateEntries);

  summary.innerHTML = `
    <div class="clockin-summary-grid">
      <div class="clockin-stat">
        <strong>${earlyOrOnTimeCount}/${weekEntries.length}</strong>
        <small>Early or on time</small>
      </div>

      <div class="clockin-stat">
        <strong>${lateEntries.length}/${weekEntries.length}</strong>
        <small>Late</small>
      </div>

      <div class="clockin-stat">
        <strong>${averageEarly === null ? "-" : `${Math.round(averageEarly)} min`}</strong>
        <small>Average early</small>
      </div>

      <div class="clockin-stat">
        <strong>${averageLate === null ? "-" : `${Math.round(averageLate)} min`}</strong>
        <small>Average late</small>
      </div>
    </div>

    <p class="clockin-week-note">
      Based on ${weekEntries.length} of 5 workdays this week.
    </p>
  `;

  renderWorkClockInChart();
}

function renderWorkClockInChart() {
  if (!workTabIsVisible()) return;

  const canvas = document.querySelector("#clock-in-chart");
  if (!canvas) return;

  const weekDateKeys = getCurrentWeekDateKeys();
  const clockInByDate = new Map(
    data.workClockIns.map((entry) => [entry.date, entry.minutes])
  );
  const goalMinutes = Number(data.workSettings.clockInGoalMinutes);

  drawLineChart(canvas, {
    labels: weekDateKeys,
    datasets: [
      {
        label: "Clock-in time",
        data: weekDateKeys.map((date) => clockInByDate.get(date) ?? null),
        pointRadius: 5,
        lineWidth: 2.5,
        color: "#3478f6"
      },
      {
        label: "9:00 AM goal",
        data: weekDateKeys.map(() => goalMinutes),
        pointRadius: 0,
        lineWidth: 2,
        dash: [7, 5],
        color: "#ff3b30"
      }
    ],
    title: "Monday–Friday clock-in times",
    yTitle: "Arrival time",
    valueFormatter: clockMinutesToLabel
  });
}

clockInButton?.addEventListener("click", saveClockInNow);

/* ---------------- Weight ---------------- */

const weightForm = document.querySelector("#weight-form");

weightForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const entryDate = document.querySelector("#weight-date").value;
  const weight = Number(document.querySelector("#weight-input").value);
  const goalText = document.querySelector("#weight-goal-input").value.trim();
  const goalDate = document.querySelector("#weight-goal-date").value;

  if (!entryDate || !Number.isFinite(weight) || weight <= 0) {
    alert("Enter a valid date and weight.");
    return;
  }

  upsertHistoryEntry(data.weights, { date: entryDate, value: weight }, "value");
  data.weightGoal = {
    value: goalText ? Number(goalText) : null,
    date: goalDate
  };

  saveData();
  renderWeight();
  renderScore();
});

function renderWeight() {
  const summary = document.querySelector("#weight-summary");
  document.querySelector("#weight-date").value ||= todayKey();
  document.querySelector("#weight-goal-input").value = data.weightGoal.value ?? "";
  document.querySelector("#weight-goal-date").value = data.weightGoal.date || "";

  if (data.weights.length === 0) {
    summary.innerHTML = `<p class="secondary-text">No weight entries yet.</p>`;
    clearChart("#weight-chart");
    return;
  }

  data.weights.sort((a, b) => a.date.localeCompare(b.date));
  const first = data.weights[0];
  const latest = data.weights.at(-1);
  const weeklyAverages = getWeeklyAveragePoints(data.weights);
  const latestWeekly = weeklyAverages.at(-1);
  const hasGoal = Number.isFinite(Number(data.weightGoal.value)) && data.weightGoal.date;

  if (document.querySelector("#weight-date").value === latest.date) {
    document.querySelector("#weight-input").value = latest.value;
  }

  if (hasGoal) {
    const goalValue = Number(data.weightGoal.value);
    const plannedToday = plannedValueForDate({
      startValue: first.value,
      goalValue,
      startDate: first.date,
      goalDate: data.weightGoal.date,
      currentDate: latest.date
    });

    const difference = latestWeekly.value - plannedToday;
    const goalIsLower = goalValue < first.value;
    const onTrack = goalIsLower
      ? latestWeekly.value <= plannedToday
      : latestWeekly.value >= plannedToday;

    summary.innerHTML = `
      <div class="status-grid">
        <div class="status-item"><strong>${latest.value.toFixed(1)}</strong><small>Latest daily</small></div>
        <div class="status-item"><strong>${latestWeekly.value.toFixed(1)}</strong><small>Weekly average</small></div>
        <div class="status-item"><strong>${goalValue.toFixed(1)}</strong><small>Goal</small></div>
      </div>
      <p class="tracking-status">
        <strong>${onTrack ? "On or ahead of the planned path" : "Behind the planned path"}</strong><br>
        Planned value for ${formatLongDate(latest.date)}: ${plannedToday.toFixed(1)}.<br>
        The weekly average is ${Math.abs(difference).toFixed(1)} ${difference >= 0 ? "above" : "below"} the planned value.
      </p>
    `;
  } else {
    summary.innerHTML = `
      <div class="status-grid">
        <div class="status-item"><strong>${latest.value.toFixed(1)}</strong><small>Latest daily</small></div>
        <div class="status-item"><strong>${latestWeekly.value.toFixed(1)}</strong><small>Weekly average</small></div>
        <div class="status-item"><strong>-</strong><small>No goal set</small></div>
      </div>
    `;
  }

  renderWeightChart();
}

function renderWeightChart() {
  if (!personalTabIsVisible()) return;

  const canvas = document.querySelector("#weight-chart");
  if (!canvas || data.weights.length === 0) return;

  const sortedWeights = [...data.weights].sort((a, b) => a.date.localeCompare(b.date));
  const first = sortedWeights[0];
  const latest = sortedWeights.at(-1);
  const hasGoal = Number.isFinite(Number(data.weightGoal.value)) && data.weightGoal.date;
  const endDate = latestDateKey(latest.date, hasGoal ? data.weightGoal.date : latest.date);
  const dateKeys = createDateRange(first.date, endDate);

  const dailyByDate = new Map(sortedWeights.map((entry) => [entry.date, entry.value]));
  const weeklyByDate = new Map(
    getWeeklyAveragePoints(sortedWeights).map((entry) => [entry.date, entry.value])
  );

  const datasets = [
    {
      label: "Daily weight",
      data: dateKeys.map((date) => dailyByDate.get(date) ?? null),
      showLine: false,
      pointRadius: 2,
      color: "#78a9ff"
    },
    {
      label: "Weekly average",
      data: dateKeys.map((date) => weeklyByDate.get(date) ?? null),
      pointRadius: 3,
      lineWidth: 3,
      color: "#3478f6"
    }
  ];

  if (hasGoal) {
    const goalValue = Number(data.weightGoal.value);
    datasets.push({
      label: "Planned path",
      data: dateKeys.map((date) => plannedValueForDate({
        startValue: first.value,
        goalValue,
        startDate: first.date,
        goalDate: data.weightGoal.date,
        currentDate: date
      })),
      pointRadius: 0,
      lineWidth: 2,
      dash: [7, 5],
      color: "#ff7a00"
    });

    datasets.push({
      label: "Goal",
      data: dateKeys.map(() => goalValue),
      pointRadius: 0,
      lineWidth: 1.5,
      dash: [2, 5],
      color: "#34c759"
    });
  }

  drawLineChart(canvas, {
    labels: dateKeys,
    datasets,
    title: "Weekly weight average",
    yTitle: "Weight (lb)",
    valueFormatter: (value) => value.toFixed(1)
  });
}

/* ---------------- Book ---------------- */

const bookForm = document.querySelector("#book-form");

bookForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = document.querySelector("#book-title").value.trim();
  const startPage = Math.max(0, Number(document.querySelector("#book-start-page").value));
  const currentPage = Number(document.querySelector("#current-page").value);
  const totalPages = Number(document.querySelector("#total-pages").value);
  const startDate = document.querySelector("#book-start-date").value;
  const deadline = document.querySelector("#book-deadline").value;

  if (!title || !startDate || !deadline) {
    alert("Enter the title, start date, and finish date.");
    return;
  }

  if (!Number.isFinite(totalPages) || totalPages <= startPage) {
    alert("Total pages must be greater than the starting page.");
    return;
  }

  if (!Number.isFinite(currentPage) || deadline < startDate) {
    alert("Check the current page and finish date.");
    return;
  }

  const changingBooks =
    data.book.title && data.book.title.trim().toLowerCase() !== title.toLowerCase();

  const history = changingBooks ? [] : (Array.isArray(data.book.history) ? data.book.history : []);
  const safeCurrentPage = clamp(currentPage, startPage, totalPages);

  data.book = {
    title,
    startPage,
    currentPage: safeCurrentPage,
    totalPages,
    startDate,
    deadline,
    history
  };

  upsertHistoryEntry(data.book.history, {
    date: todayKey(),
    page: safeCurrentPage
  }, "page");

  saveData();
  renderBook();
});

function renderBook() {
  const container = document.querySelector("#book-summary");
  const book = data.book;

  document.querySelector("#book-title").value = book.title || "";
  document.querySelector("#book-start-page").value = Number(book.startPage) || 0;
  document.querySelector("#current-page").value = Number(book.currentPage) || 0;
  document.querySelector("#total-pages").value = Number(book.totalPages) || "";
  document.querySelector("#book-start-date").value = book.startDate || todayKey();
  document.querySelector("#book-deadline").value = book.deadline || endOfCurrentMonthKey();

  const bookChartContainer = document.querySelector("#book-chart-container");
  if (!book.title || !Number(book.totalPages) || !book.startDate || !book.deadline) {
    container.innerHTML = `<p class="secondary-text">Add your book, current page, start date, and finish date.</p>`;
    if (bookChartContainer) bookChartContainer.hidden = true;
    clearChart("#book-chart");
    return;
  }
  if (bookChartContainer) bookChartContainer.hidden = false;

  const startPage = Number(book.startPage) || 0;
  const currentPage = Number(book.currentPage) || 0;
  const totalPages = Number(book.totalPages);
  const percentage = clamp(((currentPage - startPage) / (totalPages - startPage)) * 100, 0, 100);
  const plannedToday = plannedValueForDate({
    startValue: startPage,
    goalValue: totalPages,
    startDate: book.startDate,
    goalDate: book.deadline,
    currentDate: todayKey()
  });
  const plannedRounded = Math.round(plannedToday);
  const difference = currentPage - plannedRounded;
  const status = difference > 0
    ? `${difference} pages ahead of schedule`
    : difference < 0
      ? `${Math.abs(difference)} pages behind schedule`
      : "Exactly on schedule";

  container.innerHTML = `
    <div class="status-grid">
      <div class="status-item"><strong>${currentPage}</strong><small>Current page</small></div>
      <div class="status-item"><strong>${plannedRounded}</strong><small>Planned today</small></div>
      <div class="status-item"><strong>${totalPages}</strong><small>Goal page</small></div>
    </div>
    <div class="progress-track"><div class="progress-fill" style="width: ${percentage}%"></div></div>
    <p class="tracking-status"><strong>${escapeHtml(status)}</strong><br>${Math.round(percentage)}% complete</p>
  `;

  renderBookChart();
}

function renderBookChart() {
  if (!personalTabIsVisible()) return;

  const canvas = document.querySelector("#book-chart");
  const book = data.book;
  if (!canvas || !book.title || !Number(book.totalPages) || !book.startDate || !book.deadline) return;

  const endDate = latestDateKey(book.deadline, todayKey());
  const dateKeys = createDateRange(book.startDate, endDate);
  const historyByDate = new Map((book.history || []).map((entry) => [entry.date, entry.page]));
  const startPage = Number(book.startPage) || 0;
  const totalPages = Number(book.totalPages);

  drawLineChart(canvas, {
    labels: dateKeys,
    datasets: [
      {
        label: "Actual page",
        data: dateKeys.map((date) => historyByDate.get(date) ?? null),
        pointRadius: 3,
        lineWidth: 3,
        color: "#3478f6"
      },
      {
        label: "Planned page",
        data: dateKeys.map((date) => plannedValueForDate({
          startValue: startPage,
          goalValue: totalPages,
          startDate: book.startDate,
          goalDate: book.deadline,
          currentDate: date
        })),
        pointRadius: 0,
        lineWidth: 2,
        dash: [7, 5],
        color: "#ff7a00"
      },
      {
        label: "Goal",
        data: dateKeys.map(() => totalPages),
        pointRadius: 0,
        lineWidth: 1.5,
        dash: [2, 5],
        color: "#34c759"
      }
    ],
    title: "Reading progress",
    yTitle: "Page",
    valueFormatter: (value) => Math.round(value).toString()
  });
}


/* ---------------- Bible chart interaction ---------------- */

const bibleChartView = {
  mode: "30",
  windowOffset: 0,
  selectedDate: null
};

function addDaysToDateKey(dateKey, amount) {
  const date = parseDateKey(dateKey);
  if (!date) return dateKey;
  date.setDate(date.getDate() + amount);
  return dateKeyFromDate(date);
}

function getBiblePeriodForDay(day) {
  return BIBLE_PERIODS.find((period) => day >= period.startDay && day <= period.endDay) || null;
}

function getBibleReadingForDay(day) {
  return BIBLE_READINGS[day - 1] || null;
}

function getBibleScheduledDayForDate(dateKey, bible) {
  return getBibleOnePerDayTarget(dateKey, bible.deadline, bible.totalDays);
}

function getBibleViewDateKeys(bible) {
  const planStart = bibleDayToScheduleDate(1, bible);
  const planEnd = bibleDayToScheduleDate(bible.totalDays, bible);
  if (!planStart || !planEnd) return [];

  if (bibleChartView.mode === "full") {
    return createDateRange(planStart, planEnd);
  }

  const span = bibleChartView.mode === "90" ? 90 : 30;
  const baseStart = addDaysToDateKey(todayKey(), -7 + bibleChartView.windowOffset * span);
  const baseEnd = addDaysToDateKey(baseStart, span - 1);
  const start = baseStart < planStart ? planStart : baseStart;
  const end = baseEnd > planEnd ? planEnd : baseEnd;
  return createDateRange(start, end);
}

function formatBibleWindowLabel(dateKeys) {
  if (!dateKeys.length) return "";
  return `${formatLongDate(dateKeys[0])} – ${formatLongDate(dateKeys.at(-1))}`;
}

function renderBibleReadingDetails(dateKey) {
  const container = document.querySelector("#bible-reading-details");
  if (!container || !dateKey) return;

  const bible = data.bible;
  const day = getBibleScheduledDayForDate(dateKey, bible);
  const reading = getBibleReadingForDay(day);
  const period = getBiblePeriodForDay(day);
  const actualEntry = bible.history.find((entry) => entry.date === dateKey);

  if (!reading) {
    container.innerHTML = `<p class="secondary-text">No reading-plan entry for this date.</p>`;
    return;
  }

  const secondReading = reading.second
    ? `<div class="bible-reading-item"><small>Second reading</small><strong>${escapeHtml(reading.second)}</strong></div>`
    : "";

  container.innerHTML = `
    <div class="bible-reading-card-header">
      <div>
        <small>${escapeHtml(formatLongDate(dateKey))}</small>
        <h4>Day ${day}</h4>
      </div>
      <span class="bible-period-pill" style="--period-color:${period?.color || '#e5e5ea'}">
        ${escapeHtml(period?.name || "Reading plan")}
      </span>
    </div>
    <div class="bible-reading-grid">
      <div class="bible-reading-item"><small>First reading</small><strong>${escapeHtml(reading.first)}</strong></div>
      ${secondReading}
      <div class="bible-reading-item"><small>Psalm / Proverbs</small><strong>${escapeHtml(reading.psalm)}</strong></div>
    </div>
    <p class="bible-reading-note">
      Scheduled podcast day: <strong>${day}</strong>${actualEntry ? ` • You recorded Day ${Number(actualEntry.day)} on this date.` : ""}
    </p>
  `;
}

function renderBibleUpcomingReadings() {
  const container = document.querySelector("#bible-upcoming-readings");
  if (!container) return;
  const bible = data.bible;
  const dates = createDateRange(todayKey(), addDaysToDateKey(todayKey(), 6));
  container.innerHTML = dates.map((dateKey) => {
    const day = getBibleScheduledDayForDate(dateKey, bible);
    const reading = getBibleReadingForDay(day);
    const period = getBiblePeriodForDay(day);
    if (!reading) return "";
    const readings = [reading.first, reading.second, reading.psalm].filter(Boolean).join(" • ");
    return `
      <button class="bible-upcoming-row" type="button" data-bible-reading-date="${dateKey}">
        <span class="bible-upcoming-date"><strong>${formatChartDate(dateKey)}</strong><small>Day ${day}</small></span>
        <span class="bible-upcoming-copy"><strong>${escapeHtml(period?.name || "")}</strong><small>${escapeHtml(readings)}</small></span>
        <span aria-hidden="true">›</span>
      </button>
    `;
  }).join("");

  container.querySelectorAll("[data-bible-reading-date]").forEach((button) => {
    button.addEventListener("click", () => {
      bibleChartView.selectedDate = button.dataset.bibleReadingDate;
      renderBibleReadingDetails(bibleChartView.selectedDate);
      renderBibleChart();
    });
  });
}

function drawBibleChart(canvas, dateKeys, bible) {
  const { context: ctx, width, height } = prepareCanvas(canvas);
  ctx.clearRect(0, 0, width, height);
  if (!dateKeys.length) return;

  const isDark = document.documentElement.classList.contains("dark");
  const titleColor = isDark ? "#f2f2f7" : "#1c1c1e";
  const axisColor = isDark ? "#98989d" : "#6e6e73";
  const gridColor = isDark ? "rgba(152,152,157,.24)" : "rgba(110,110,115,.22)";
  const todayLineColor = isDark ? "rgba(242,242,247,.55)" : "rgba(28,28,30,.55)";

  const padding = { top: 64, right: 18, bottom: 52, left: 54 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const yMin = 0;
  const yMax = 365;
  const xForIndex = (index) => padding.left + (dateKeys.length === 1 ? plotWidth / 2 : (index / (dateKeys.length - 1)) * plotWidth);
  const yForValue = (value) => padding.top + ((yMax - value) / (yMax - yMin)) * plotHeight;
  const dayWidth = dateKeys.length > 1 ? plotWidth / (dateKeys.length - 1) : plotWidth;

  // Period bands from the official timeline, mapped onto scheduled calendar dates.
  getBibleTimelineVerticalBands(dateKeys, bible).forEach((band) => {
    let left = xForIndex(band.startIndex) - dayWidth / 2;
    let right = xForIndex(band.endIndex) + dayWidth / 2;
    left = Math.max(padding.left, left);
    right = Math.min(width - padding.right, right);
    ctx.save();
    ctx.globalAlpha = band.fullLabel === "The Church" ? 0.5 : 0.28;
    ctx.fillStyle = band.color;
    ctx.fillRect(left, padding.top, right - left, plotHeight);
    ctx.restore();

    if (right - left > 48) {
      ctx.save();
      ctx.fillStyle = (band.fullLabel === "Divided Kingdom" || isDark) ? "#f2f2f7" : "#1c1c1e";
      ctx.globalAlpha = 0.86;
      ctx.font = "700 10px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(band.label, left + (right - left) / 2, padding.top + 7, Math.max(40, right - left - 8));
      ctx.restore();
    }
  });

  // Fixed podcast-day axis: 0 to 365.
  const yTicks = [0, 50, 100, 150, 200, 250, 300, 365];
  ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
  yTicks.forEach((tick) => {
    const y = yForValue(tick);
    ctx.strokeStyle = tick === 365 ? "rgba(52,199,89,.6)" : gridColor;
    ctx.lineWidth = tick === 365 ? 1.5 : 1;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
    ctx.fillStyle = axisColor;
    ctx.textAlign = "right";
    ctx.fillText(String(tick), padding.left - 8, y + 4);
  });

  // X-axis date labels.
  const tickCount = Math.min(bibleChartView.mode === "full" ? 7 : 6, dateKeys.length);
  for (let tick = 0; tick < tickCount; tick += 1) {
    const index = Math.round((tick / Math.max(tickCount - 1, 1)) * (dateKeys.length - 1));
    ctx.fillStyle = axisColor;
    ctx.textAlign = "center";
    ctx.fillText(formatChartDate(dateKeys[index]), xForIndex(index), height - 24);
  }

  // Axis title and chart title.
  ctx.save();
  ctx.translate(15, padding.top + plotHeight / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = "#6e6e73";
  ctx.textAlign = "center";
  ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("Podcast day", 0, 0);
  ctx.restore();

  ctx.fillStyle = titleColor;
  ctx.font = "700 15px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("Bible in a Year schedule", padding.left, 24);
  ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillStyle = "#6e6e73";
  ctx.fillText("Tap or hover a date to see its readings", padding.left, 42);

  // Planned one-a-day line.
  ctx.strokeStyle = "#ff7a00";
  ctx.lineWidth = 2.25;
  ctx.setLineDash([7, 5]);
  ctx.beginPath();
  dateKeys.forEach((dateKey, index) => {
    const value = getBibleScheduledDayForDate(dateKey, bible);
    const x = xForIndex(index);
    const y = yForValue(value);
    if (index === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();
  ctx.setLineDash([]);

  // Actual progress history.
  const historyByDate = new Map(bible.history.map((entry) => [entry.date, Number(entry.day)]));
  const actualPoints = dateKeys.map((dateKey, index) => ({ dateKey, index, value: historyByDate.get(dateKey) ?? null })).filter((point) => point.value !== null);
  if (actualPoints.length) {
    ctx.strokeStyle = "#3478f6";
    ctx.lineWidth = 3;
    ctx.beginPath();
    actualPoints.forEach((point, i) => {
      const x = xForIndex(point.index);
      const y = yForValue(point.value);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.fillStyle = "#3478f6";
    actualPoints.forEach((point) => {
      ctx.beginPath();
      ctx.arc(xForIndex(point.index), yForValue(point.value), 4, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Today marker.
  const todayIndex = dateKeys.indexOf(todayKey());
  if (todayIndex >= 0) {
    const x = xForIndex(todayIndex);
    ctx.strokeStyle = todayLineColor;
    ctx.lineWidth = 1.25;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(x, padding.top);
    ctx.lineTo(x, padding.top + plotHeight);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = titleColor;
    ctx.font = "700 10px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Today", x, padding.top + plotHeight + 18);
  }

  // Selected-date marker and planned-day dot.
  const selectedDate = bibleChartView.selectedDate || todayKey();
  const selectedIndex = dateKeys.indexOf(selectedDate);
  if (selectedIndex >= 0) {
    const x = xForIndex(selectedIndex);
    const plannedDay = getBibleScheduledDayForDate(selectedDate, bible);
    const y = yForValue(plannedDay);
    ctx.strokeStyle = "#5856d6";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(x, padding.top);
    ctx.lineTo(x, padding.top + plotHeight);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#5856d6";
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Compact legend.
  const legendY = height - 7;
  ctx.font = "10px -apple-system, BlinkMacSystemFont, sans-serif";
  const legend = [
    ["#3478f6", "Actual"],
    ["#ff7a00", "Schedule"],
    ["#5856d6", "Selected"]
  ];
  let legendX = padding.left;
  legend.forEach(([color, label]) => {
    ctx.fillStyle = color;
    ctx.fillRect(legendX, legendY - 7, 10, 3);
    ctx.fillStyle = "#6e6e73";
    ctx.textAlign = "left";
    ctx.fillText(label, legendX + 14, legendY);
    legendX += 14 + ctx.measureText(label).width + 18;
  });

  canvas.__bibleChartMeta = { dateKeys, padding, plotWidth, plotHeight, xForIndex };
}

function selectBibleChartDateFromPointer(event) {
  const canvas = document.querySelector("#bible-chart");
  const meta = canvas?.__bibleChartMeta;
  if (!canvas || !meta || !meta.dateKeys.length) return;
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  if (x < meta.padding.left || x > rect.width - meta.padding.right) return;
  const fraction = clamp((x - meta.padding.left) / meta.plotWidth, 0, 1);
  const index = Math.round(fraction * (meta.dateKeys.length - 1));
  const dateKey = meta.dateKeys[index];
  if (!dateKey) return;
  bibleChartView.selectedDate = dateKey;
  renderBibleReadingDetails(dateKey);
  drawBibleChart(canvas, meta.dateKeys, data.bible);
}

function initializeBibleChartControls() {
  document.querySelectorAll("[data-bible-range]").forEach((button) => {
    button.addEventListener("click", () => {
      bibleChartView.mode = button.dataset.bibleRange;
      bibleChartView.windowOffset = 0;
      bibleChartView.selectedDate = todayKey();
      document.querySelectorAll("[data-bible-range]").forEach((item) => item.classList.toggle("active", item === button));
      renderBibleChart();
    });
  });

  document.querySelector("#bible-prev-window")?.addEventListener("click", () => {
    if (bibleChartView.mode === "full") return;
    bibleChartView.windowOffset -= 1;
    renderBibleChart();
  });
  document.querySelector("#bible-next-window")?.addEventListener("click", () => {
    if (bibleChartView.mode === "full") return;
    bibleChartView.windowOffset += 1;
    renderBibleChart();
  });
  document.querySelector("#bible-today-window")?.addEventListener("click", () => {
    bibleChartView.windowOffset = 0;
    bibleChartView.selectedDate = todayKey();
    renderBibleReadingDetails(todayKey());
    renderBibleChart();
  });

  const canvas = document.querySelector("#bible-chart");
  canvas?.addEventListener("click", selectBibleChartDateFromPointer);
  canvas?.addEventListener("pointermove", (event) => {
    if (event.pointerType === "mouse") selectBibleChartDateFromPointer(event);
  });
}

/* ---------------- Bible in a Year ---------------- */

const bibleForm = document.querySelector("#bible-form");

bibleForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const entryDate = document.querySelector("#bible-entry-date").value;
  const currentDay = Number(document.querySelector("#bible-current-day").value);
  const deadline = document.querySelector("#bible-deadline").value;

  if (!entryDate || !deadline) {
    alert("Enter an update date and a finish date.");
    return;
  }

  if (!Number.isInteger(currentDay) || currentDay < 1 || currentDay > 365) {
    alert("Current day must be a whole number from 1 through 365.");
    return;
  }

  if (deadline < data.bible.startDate) {
    alert("The finish date must be on or after the tracker start date.");
    return;
  }

  upsertHistoryEntry(
    data.bible.history,
    { date: entryDate, day: currentDay },
    "day"
  );

  data.bible.deadline = deadline;
  data.bible.currentDay = Number(data.bible.history.at(-1)?.day ?? currentDay);

  saveData();
  renderBible();
});

function daysBetween(startKey, endKey) {
  const start = parseDateKey(startKey);
  const end = parseDateKey(endKey);

  if (!start || !end) return 0;
  return Math.round((end.getTime() - start.getTime()) / 86400000);
}

function getBibleOnePerDayTarget(dateKey, deadlineKey, totalDays = 365) {
  const daysRemaining = Math.max(0, daysBetween(dateKey, deadlineKey));
  return clamp(totalDays - daysRemaining, 1, totalDays);
}

function renderBible() {
  const summary = document.querySelector("#bible-summary");
  const bible = data.bible;

  if (!summary) return;

  const entryDateInput = document.querySelector("#bible-entry-date");
  const currentDayInput = document.querySelector("#bible-current-day");
  const deadlineInput = document.querySelector("#bible-deadline");

  if (entryDateInput) entryDateInput.value ||= todayKey();
  if (currentDayInput) currentDayInput.value = bible.currentDay;
  if (deadlineInput) deadlineInput.value = bible.deadline;

  const calendarDaysRemaining = Math.max(
    0,
    daysBetween(todayKey(), bible.deadline)
  );

  const shouldBeOnDay = getBibleOnePerDayTarget(
    todayKey(),
    bible.deadline,
    bible.totalDays
  );

  const daysDifference = bible.currentDay - shouldBeOnDay;
  const episodesRemaining = Math.max(0, bible.totalDays - bible.currentDay);
  const catchUpEpisodes = Math.max(0, shouldBeOnDay - bible.currentDay);
  const percentage = clamp(
    (bible.currentDay / bible.totalDays) * 100,
    0,
    100
  );

  let status = "Exactly on the one-a-day schedule";

  if (daysDifference > 0) {
    status = `${daysDifference} ${daysDifference === 1 ? "day" : "days"} ahead`;
  }

  if (daysDifference < 0) {
    const daysBehind = Math.abs(daysDifference);
    status = `${daysBehind} ${daysBehind === 1 ? "day" : "days"} behind`;
  }

  const catchUpMessage = catchUpEpisodes > 0
    ? `<br>Complete ${catchUpEpisodes} extra ${catchUpEpisodes === 1 ? "episode" : "episodes"} to catch up.`
    : "";

  summary.innerHTML = `
    <div class="status-grid">
      <div class="status-item">
        <strong>${bible.currentDay}</strong>
        <small>Current day</small>
      </div>

      <div class="status-item">
        <strong>${shouldBeOnDay}</strong>
        <small>Should be on today</small>
      </div>

      <div class="status-item">
        <strong>${bible.totalDays}</strong>
        <small>Goal day</small>
      </div>
    </div>

    <div class="progress-track">
      <div class="progress-fill" style="width: ${percentage}%"></div>
    </div>

    <p class="tracking-status">
      <strong>${escapeHtml(status)}</strong><br>
      One-a-day calculation: ${bible.totalDays} − ${calendarDaysRemaining}
      days remaining = Day ${shouldBeOnDay}.<br>
      ${episodesRemaining} episodes remaining.
      ${catchUpMessage}<br>
      Finish date: ${formatLongDate(bible.deadline)}.
    </p>
  `;

  renderBibleChart();
}


function bibleDayToScheduleDate(bibleDay, bible) {
  const finishDate = parseDateKey(bible.deadline);
  if (!finishDate) return null;
  const date = new Date(finishDate);
  date.setDate(date.getDate() - (bible.totalDays - bibleDay));
  return dateKeyFromDate(date);
}

function getBibleTimelineVerticalBands(dateKeys, bible) {
  if (!dateKeys.length) return [];
  const firstVisibleDate = dateKeys[0];
  const lastVisibleDate = dateKeys.at(-1);

  return BIBLE_PERIODS.map((period) => {
    const periodStartDate = bibleDayToScheduleDate(period.startDay, bible);
    const periodEndDate = bibleDayToScheduleDate(period.endDay, bible);
    if (!periodStartDate || !periodEndDate) return null;
    if (periodEndDate < firstVisibleDate || periodStartDate > lastVisibleDate) return null;

    const visibleStartDate = periodStartDate < firstVisibleDate ? firstVisibleDate : periodStartDate;
    const visibleEndDate = periodEndDate > lastVisibleDate ? lastVisibleDate : periodEndDate;
    const startIndex = dateKeys.indexOf(visibleStartDate);
    const endIndex = dateKeys.indexOf(visibleEndDate);
    if (startIndex < 0 || endIndex < 0) return null;

    return {
      label: period.graphLabel,
      fullLabel: period.name,
      startIndex,
      endIndex,
      color: period.color
    };
  }).filter(Boolean);
}

function renderBibleChart() {
  if (!spiritualTabIsVisible()) return;
  const canvas = document.querySelector("#bible-chart");
  const bible = data.bible;
  if (!canvas || !bible.deadline) return;

  const dateKeys = getBibleViewDateKeys(bible);
  const label = document.querySelector("#bible-window-label");
  if (label) label.textContent = formatBibleWindowLabel(dateKeys);

  const navDisabled = bibleChartView.mode === "full";
  const prev = document.querySelector("#bible-prev-window");
  const next = document.querySelector("#bible-next-window");
  if (prev) prev.disabled = navDisabled;
  if (next) next.disabled = navDisabled;

  if (!bibleChartView.selectedDate || !dateKeys.includes(bibleChartView.selectedDate)) {
    bibleChartView.selectedDate = dateKeys.includes(todayKey()) ? todayKey() : dateKeys[Math.floor(dateKeys.length / 2)];
  }

  drawBibleChart(canvas, dateKeys, bible);
  renderBibleReadingDetails(bibleChartView.selectedDate);
  renderBibleUpcomingReadings();
}

/* ---------------- Screen Time ---------------- */

const screenTimeForm = document.querySelector("#screen-time-form");

screenTimeForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const totalMinutes = Math.max(0, Number(document.querySelector("#total-screen-minutes").value));
  const productiveMinutes = clamp(
    Number(document.querySelector("#productive-screen-minutes").value),
    0,
    totalMinutes
  );
  const targetMinutes = Math.max(1, Number(document.querySelector("#screen-target-minutes").value));

  data.dailyLogs[todayKey()] = {
    ...data.dailyLogs[todayKey()],
    totalScreenMinutes: totalMinutes,
    productiveScreenMinutes: productiveMinutes
  };
  data.settings.screenTargetMinutes = targetMinutes;

  saveData();
  renderScreenTime();
  renderScore();
});

function getTodayLog() {
  return data.dailyLogs[todayKey()] ?? {
    totalScreenMinutes: 0,
    productiveScreenMinutes: 0
  };
}

function getScreenTimeScore() {
  const log = getTodayLog();
  const nonproductiveMinutes = Math.max(
    0,
    Number(log.totalScreenMinutes || 0) - Number(log.productiveScreenMinutes || 0)
  );
  const target = Number(data.settings.screenTargetMinutes || 120);

  if (nonproductiveMinutes <= target) return 25;
  return clamp(25 * (target / nonproductiveMinutes), 0, 25);
}

function renderScreenTime() {
  const log = getTodayLog();
  const target = Number(data.settings.screenTargetMinutes || 120);

  document.querySelector("#total-screen-minutes").value = log.totalScreenMinutes || "";
  document.querySelector("#productive-screen-minutes").value = log.productiveScreenMinutes || 0;
  document.querySelector("#screen-target-minutes").value = target;

  const nonproductiveMinutes = Math.max(
    0,
    Number(log.totalScreenMinutes || 0) - Number(log.productiveScreenMinutes || 0)
  );

  document.querySelector("#screen-time-summary").innerHTML = `
    <p>Counted as nonproductive: <strong>${nonproductiveMinutes} minutes</strong></p>
    <p class="secondary-text">Screen Time score: ${getScreenTimeScore().toFixed(1)} / 25</p>
  `;
}

/* ---------------- Productivity score ---------------- */

function getMondayDateFromDate(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

function getTrainingWeekStats() {
  const workouts = Array.isArray(data.workouts) ? data.workouts : [];
  const weeklyGoal = clamp(Number(data.settings?.weeklyWorkoutGoal || 4), 1, 7);
  const countsByWeek = new Map();

  workouts.forEach((workout) => {
    if (!workout?.date || !/^\d{4}-\d{2}-\d{2}$/.test(workout.date)) return;
    const parts = workout.date.split("-").map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    const weekKey = dateKeyFromDate(getMondayDateFromDate(d));
    countsByWeek.set(weekKey, (countsByWeek.get(weekKey) || 0) + 1);
  });

  const currentMonday = getMondayDateFromDate(new Date());
  const currentWeekKey = dateKeyFromDate(currentMonday);
  const weekCount = countsByWeek.get(currentWeekKey) || 0;

  let streak = 0;
  const cursor = new Date(currentMonday);
  if (weekCount < weeklyGoal) {
    cursor.setDate(cursor.getDate() - 7);
  }
  while ((countsByWeek.get(dateKeyFromDate(cursor)) || 0) >= weeklyGoal) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 7);
  }

  return { weekCount, weeklyGoal, streak, total: workouts.length };
}

function getTrainingScore() {
  const { weekCount, weeklyGoal } = getTrainingWeekStats();
  return clamp((weekCount / weeklyGoal) * 15, 0, 15);
}

function getGoalScore() {
  const today = todayKey();
  const responsibilities = [];

  (Array.isArray(data.goals) ? data.goals : [])
    .filter((goal) => goal.category !== "school")
    .forEach((goal) => {
      if (goal.completed) {
        if (goal.completedAt?.slice(0, 10) === today) responsibilities.push({ completed: true });
      } else if (goal.deadline <= today) {
        responsibilities.push({ completed: false });
      }
    });

  if (!responsibilities.length) return 60;
  return (responsibilities.filter((item) => item.completed).length / responsibilities.length) * 60;
}

function getProductivityScore() {
  const goalScore = getGoalScore();
  const screenScore = getScreenTimeScore();
  const trainingScore = getTrainingScore();
  return {
    goalScore,
    screenScore,
    trainingScore,
    total: Math.round(goalScore + screenScore + trainingScore)
  };
}

function renderScore() {
  window.__dialedRenderHomeGlance?.();
  const score = getProductivityScore();
  document.querySelector("#score-value").textContent = score.total;
  document.querySelector("#review-score").textContent = score.total;
  document.querySelector("#score-breakdown").innerHTML = `
    <div class="score-row"><span>To-do completion</span><strong>${score.goalScore.toFixed(1)} / 60</strong></div>
    <div class="score-row"><span>Screen Time</span><strong>${score.screenScore.toFixed(1)} / 25</strong></div>
    <div class="score-row"><span>Training (weekly pace)</span><strong>${score.trainingScore.toFixed(1)} / 15</strong></div>
  `;
  renderWeeklyReview(data, {
    todayKey,
    dateKeyFromDate,
    getMondayDateFromDate,
    clockMinutesToLabel,
    escapeHtml,
    clamp
  });
}

const reviewDialog = document.querySelector("#review-dialog");

document.querySelector("#review-button").addEventListener("click", () => {
  renderScore();
  reviewDialog.showModal();
});

document.querySelector("#close-review").addEventListener("click", () => {
  reviewDialog.close();
});

/* ---------------- Service worker ---------------- */

if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("./sw.js");
    } catch (error) {
      console.error("Service worker registration failed:", error);
    }
  });
}

/* ---------------- Main rendering ---------------- */

function renderDate() {
  document.querySelector("#today-date").textContent = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric"
  }).format(new Date());
}

function render() {
  renderDate();
  renderGoals();
  renderWorkClockIn();
  renderWeight();
  renderBook();
  renderBible();
  renderScreenTime();
  window.__dialedRenderTraining?.();
  window.__dialedRenderCardio?.();
  window.__dialedRenderHomeGlance?.();
  renderScore();
  const activeTab = document.querySelector(".tab-button.active")?.dataset.tab || "home";
  if (pageTitle) {
    pageTitle.textContent = TAB_TITLES[activeTab] || "Home";
  }
}

window.addEventListener("resize", () => {
  if (!workTabIsVisible() && !personalTabIsVisible() && !spiritualTabIsVisible()) {
    return;
  }

  window.clearTimeout(window.__productivityResizeTimer);
  window.__productivityResizeTimer = window.setTimeout(() => {
    if (workTabIsVisible()) {
      renderWorkClockInChart();
    }

    if (personalTabIsVisible()) {
      renderWeightChart();
      renderBookChart();
    }

    if (spiritualTabIsVisible()) {
      renderBibleChart();
    }
  }, 100);
});

initializeBibleChartControls();
render();

/* ---------------- Theme Toggle & JSON Backup ---------------- */
(function initDashboardControls() {
  const THEME_KEY = "personal-productivity-theme";
  const themeBtn = document.querySelector("#theme-toggle-button");
  const themeLabel = document.querySelector("#theme-toggle-label");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const exportBtn = document.querySelector("#export-data-button");
  const importBtn = document.querySelector("#import-data-button");
  const importInput = document.querySelector("#import-data-input");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    if (themeLabel) {
      themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", isDark ? "#111113" : "#f7f7f8");
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);

  const mobileThemeBtn = document.querySelector("#mobile-theme-button");
  const mobileExportBtn = document.querySelector("#mobile-export-button");
  const mobileImportBtn = document.querySelector("#mobile-import-button");

  function syncMobileThemeLabel() {
    if (mobileThemeBtn) {
      mobileThemeBtn.textContent = document.documentElement.classList.contains("dark") ? "Light mode" : "Dark mode";
    }
  }
  syncMobileThemeLabel();

  function toggleTheme() {
    const nextTheme = document.documentElement.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem(THEME_KEY, nextTheme);
    applyTheme(nextTheme);
    syncMobileThemeLabel();
    renderWorkClockInChart();
    renderWeightChart();
    renderBookChart();
    renderBibleChart();
    window.__dialedRenderTraining?.();
  }

  themeBtn?.addEventListener("click", toggleTheme);
  mobileThemeBtn?.addEventListener("click", toggleTheme);
  mobileExportBtn?.addEventListener("click", () => exportBtn?.click());
  mobileImportBtn?.addEventListener("click", () => importBtn?.click());

  exportBtn?.addEventListener("click", () => {
    const raw = localStorage.getItem(STORAGE_KEY) || JSON.stringify(data, null, 2);
    const blob = new Blob([raw], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const dateStr = todayKey();
    a.href = url;
    a.download = `dialed-backup-${dateStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  importBtn?.addEventListener("click", () => {
    importInput?.click();
  });

  importInput?.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        if (!parsed || typeof parsed !== "object") {
          throw new Error("Invalid backup format");
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        data = loadData();
        render();
      } catch (err) {
        alert("Could not import backup: invalid JSON file.");
      }
    };
    reader.readAsText(file);
    importInput.value = "";
  });
})();

/* ---------------- Modular Training & Cardio ---------------- */
const trainingApi = initTrainingModule({
  getData: () => data,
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
});
window.__dialedRenderTraining = trainingApi.renderTraining;
window.__dialedRenderCardio = trainingApi.renderCardio;
window.__dialedGetCurrentWeekPlan = trainingApi.getCurrentWeekPlan;

/* ---------------- Seamless Morning Glory Auto-Height ---------------- */
(function initMorningGloryFrame() {
  const frame = document.querySelector("#morning-glory-frame");
  if (!frame) return;

  let mgResizeObserver = null;
  let rafId = null;

  function resizeFrame() {
    try {
      const doc = frame.contentDocument || frame.contentWindow?.document;
      if (!doc || !doc.body) return;
      doc.documentElement.style.background = "transparent";
      doc.body.style.background = "transparent";
      doc.body.style.zoom = "1";

      const frameWidth = frame.clientWidth;
      const contentWidth = doc.documentElement?.scrollWidth || doc.body.scrollWidth;
      if (frameWidth > 0 && contentWidth > frameWidth + 4) {
        doc.body.style.zoom = String(frameWidth / contentWidth);
      }

      frame.style.height = "0px";
      const height = Math.max(doc.body.scrollHeight, doc.documentElement?.scrollHeight || 0);
      frame.style.height = height > 200 ? `${height + 24}px` : "700px";
    } catch (_) {
      // Ignore cross-origin errors if any
    }
  }

  function scheduleResize() {
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    rafId = window.requestAnimationFrame(() => {
      rafId = null;
      resizeFrame();
    });
  }

  function bindFrameObservers() {
    scheduleResize();
    try {
      const doc = frame.contentDocument || frame.contentWindow?.document;
      if (!doc?.body) return;
      doc.querySelectorAll("img").forEach((img) => {
        if (!img.complete) {
          img.addEventListener("load", scheduleResize, { once: true });
          img.addEventListener("error", scheduleResize, { once: true });
        }
      });
      if ("ResizeObserver" in window) {
        mgResizeObserver?.disconnect();
        mgResizeObserver = new ResizeObserver(scheduleResize);
        mgResizeObserver.observe(doc.body);
      }
    } catch (_) {}
    window.setTimeout(scheduleResize, 250);
    window.setTimeout(scheduleResize, 900);
  }

  frame.addEventListener("load", bindFrameObservers);
  if (frame.contentDocument?.readyState === "complete") {
    bindFrameObservers();
  }
  window.addEventListener("resize", scheduleResize);
  window.__dialedResizeMorningGlory = scheduleResize;
})();

/* ---------------- Modular Cloud Sync (Google Drive) ---------------- */
const cloudSyncApi = initCloudSync({
  storageKey: STORAGE_KEY,
  getData: () => data,
  setData: () => { data = loadData(); },
  render
});
window.__dialedQueueAutoSync = cloudSyncApi.queueAutoSync;

/* ---------------- Home Glance Strip ---------------- */
(function initHomeGlanceStrip() {
  const tasksEl = document.querySelector("#glance-tasks");
  const trainingEl = document.querySelector("#glance-training");
  const bibleEl = document.querySelector("#glance-bible");

  document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.jumpTab;
      document.querySelector(`.tab-button[data-tab="${target}"]`)?.click();
    });
  });

  function renderHomeGlance() {
    if (tasksEl) {
      const today = todayKey();
      const dueCount = (Array.isArray(data.goals) ? data.goals : []).filter(
        (g) => g.category !== "school" && !g.completed && g.deadline <= today
      ).length;
      tasksEl.textContent = dueCount === 0 ? "All clear ✓" : `${dueCount} due`;
    }

    if (trainingEl) {
      const today = todayKey();
      const doneToday = (Array.isArray(data.workouts) ? data.workouts : []).some((w) => w.date === today);
      const plan = window.__dialedGetCurrentWeekPlan?.() || [];
      const todayPlan = plan.find((p) => p.date === today);
      if (doneToday) {
        trainingEl.textContent = "Logged ✓";
      } else if (todayPlan) {
        trainingEl.textContent = `${todayPlan.focus} · ${todayPlan.duration}m`;
      } else {
        trainingEl.textContent = "Open";
      }
    }

    if (bibleEl) {
      const day = data.bible?.currentDay;
      bibleEl.textContent = day ? `Day ${day} / 365` : "Track";
    }
  }

  window.__dialedRenderHomeGlance = renderHomeGlance;
  renderHomeGlance();
})();
