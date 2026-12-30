// Weekly Review summary module (rendered inside #review-dialog)

export function renderWeeklyReview(data, helpers) {
  const container = document.querySelector("#weekly-review-section");
  if (!container) return;

  const {
    todayKey,
    dateKeyFromDate,
    getMondayDateFromDate,
    clockMinutesToLabel,
    escapeHtml,
    clamp
  } = helpers;

  const monday = getMondayDateFromDate(new Date());
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  const mondayKey = dateKeyFromDate(monday);
  const sundayKey = dateKeyFromDate(sunday);

  const fmtShort = (d) =>
    new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(d);

  // Workouts & weekly goal
  const workouts = Array.isArray(data.workouts) ? data.workouts : [];
  const weekWorkouts = workouts.filter((w) => w.date >= mondayKey && w.date <= sundayKey);
  const weeklyGoal = clamp(Number(data.settings?.weeklyWorkoutGoal || 4), 1, 7);

  // StairMaster minutes
  const cardioLogs = Array.isArray(data.cardioLogs) ? data.cardioLogs : [];
  const weekCardioMin = cardioLogs
    .filter((c) => c.date >= mondayKey && c.date <= sundayKey)
    .reduce((sum, c) => sum + Number(c.minutes || 0), 0);

  // Tasks completed this week (excluding retired school category)
  const goals = Array.isArray(data.goals) ? data.goals : [];
  const tasksDoneThisWeek = goals.filter((g) => {
    if (g.category === "school" || !g.completed || !g.completedAt) return false;
    const key = String(g.completedAt).slice(0, 10);
    return key >= mondayKey && key <= sundayKey;
  }).length;

  // Avg work clock-in time this week
  const weekClockIns = (Array.isArray(data.workClockIns) ? data.workClockIns : []).filter(
    (c) => c.date >= mondayKey && c.date <= sundayKey && Number.isFinite(Number(c.minutes))
  );
  const avgClockIn = weekClockIns.length
    ? clockMinutesToLabel(
        weekClockIns.reduce((sum, c) => sum + Number(c.minutes), 0) / weekClockIns.length
      )
    : "—";

  // Avg nonproductive Screen Time this week
  const dailyLogs = data.dailyLogs || {};
  const screenEntries = Object.entries(dailyLogs)
    .filter(([k]) => k >= mondayKey && k <= sundayKey)
    .map(([, log]) =>
      Math.max(0, Number(log?.totalScreenMinutes || 0) - Number(log?.productiveScreenMinutes || 0))
    )
    .filter((mins) => mins > 0);
  const avgScreen = screenEntries.length
    ? `${Math.round(screenEntries.reduce((a, b) => a + b, 0) / screenEntries.length)} min`
    : "—";

  // Bible progress & days logged this week
  const bibleDay = Number(data.bible?.currentDay || 0);
  const bibleTotal = Number(data.bible?.totalDays || 365);
  const bibleHistory = Array.isArray(data.bible?.history) ? data.bible.history : [];
  const bibleThisWeek = bibleHistory.filter((h) => h.date >= mondayKey && h.date <= sundayKey).length;

  // Pages read this week across all books
  let pagesThisWeek = 0;
  (Array.isArray(data.books) ? data.books : []).forEach((book) => {
    const asc = [...(book.history || [])].sort((a, b) => (a.date || "").localeCompare(b.date || ""));
    let prev = Number(book.startPage) || 0;
    asc.forEach((h) => {
      const pg = Number(h.page || 0);
      const isBaseline = String(h.note || "").toLowerCase() === "starting point";
      if (!isBaseline && h.date >= mondayKey && h.date <= sundayKey && pg > prev) {
        pagesThisWeek += pg - prev;
      }
      prev = Math.max(prev, pg);
    });
  });

  container.innerHTML = `
    <h3>Weekly Review</h3>
    <p class="weekly-review-sub">${escapeHtml(fmtShort(monday))}–${escapeHtml(fmtShort(sunday))} · Live snapshot</p>
    <div class="weekly-review-grid">
      <div class="review-stat">
        <strong>${weekWorkouts.length} / ${weeklyGoal}</strong>
        <small>Workouts</small>
      </div>
      <div class="review-stat">
        <strong>${weekCardioMin} min</strong>
        <small>StairMaster</small>
      </div>
      <div class="review-stat">
        <strong>${escapeHtml(avgClockIn)}</strong>
        <small>Avg clock-in</small>
      </div>
      <div class="review-stat">
        <strong>${tasksDoneThisWeek} done</strong>
        <small>Tasks finished</small>
      </div>
      <div class="review-stat">
        <strong>${escapeHtml(avgScreen)}</strong>
        <small>Avg nonprod. screen</small>
      </div>
      <div class="review-stat">
        <strong>Day ${bibleDay || "—"}</strong>
        <small>Bible (${bibleThisWeek} updates · /${bibleTotal})</small>
      </div>
      <div class="review-stat" style="grid-column: 1 / -1;">
        <strong>${pagesThisWeek} pages read</strong>
        <small>Reading log this week</small>
      </div>
    </div>
  `;
}
