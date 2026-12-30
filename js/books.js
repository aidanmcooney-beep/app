// Reading Library, Roadmap, Session History & Planning Module

const Q1_2027_BOOKS = [
  {
    title: "Confessions",
    author: "St. Augustine",
    startPage: 0,
    currentPage: 60,
    totalPages: 360,
    startDate: "2027-01-01",
    deadline: "2027-01-31",
    status: "reading",
    notes: "Edit total pages to match your translation (e.g., Chadwick, Boulding, or Sheed)."
  },
  {
    title: "Introduction to the Devout Life (Philothea)",
    author: "St. Francis de Sales",
    startPage: 0,
    currentPage: 0,
    totalPages: 300,
    startDate: "2027-02-01",
    deadline: "2027-02-28",
    status: "queued",
    notes: "February reading — edit total pages to match your edition."
  },
  {
    title: "The Imitation of Christ",
    author: "Thomas à Kempis",
    startPage: 0,
    currentPage: 0,
    totalPages: 240,
    startDate: "2027-03-01",
    deadline: "2027-03-31",
    status: "queued",
    notes: "March / Lenten reading — edit total pages to match your edition."
  }
];

export function initBooksModule(deps) {
  const {
    getData,
    saveData,
    makeId,
    todayKey,
    parseDateKey,
    dateKeyFromDate,
    daysBetween,
    formatLongDate,
    plannedValueForDate,
    escapeHtml,
    clamp
  } = deps;

  const spotlightEl = document.querySelector("#book-spotlight");
  const quickLogForm = document.querySelector("#book-log-form");
  const logDateInput = document.querySelector("#book-log-date");
  const logPageInput = document.querySelector("#book-log-page");
  const logNoteInput = document.querySelector("#book-log-note");
  const chartContainer = document.querySelector("#book-chart-container");
  const chartCanvas = document.querySelector("#book-chart");
  const roadmapEl = document.querySelector("#book-roadmap-list");
  const historyEl = document.querySelector("#book-history-list");
  const finishedEl = document.querySelector("#book-finished-list");
  const addBookBtn = document.querySelector("#add-book-button");
  const quickAddBtns = document.querySelectorAll("[data-book-bump]");

  // Add/Edit Book modal
  const dialog = document.querySelector("#book-dialog");
  const form = document.querySelector("#book-dialog-form");
  const dialogHeading = document.querySelector("#book-dialog-heading");
  const idInput = document.querySelector("#book-edit-id");
  const titleInput = document.querySelector("#book-edit-title");
  const authorInput = document.querySelector("#book-edit-author");
  const startPageInput = document.querySelector("#book-edit-start-page");
  const currentPageInput = document.querySelector("#book-edit-current-page");
  const totalPagesInput = document.querySelector("#book-edit-total-pages");
  const startDateInput = document.querySelector("#book-edit-start-date");
  const deadlineInput = document.querySelector("#book-edit-deadline");
  const statusInput = document.querySelector("#book-edit-status");
  const ratingInput = document.querySelector("#book-edit-rating");
  const notesInput = document.querySelector("#book-edit-notes");
  const cancelBtn = document.querySelector("#cancel-book-dialog");

  function ensureBooksData() {
    const data = getData();
    if (!Array.isArray(data.books)) data.books = [];

    if (!data.booksSeedVersion) {
      // Preserve any existing legacy single book if configured
      if (data.book?.title && Number(data.book.totalPages) > 0) {
        const legacyExists = data.books.some(
          (b) => b.title.toLowerCase() === data.book.title.trim().toLowerCase()
        );
        if (!legacyExists) {
          data.books.push({
            id: `b-${makeId()}`,
            title: data.book.title.trim(),
            author: "",
            startPage: Number(data.book.startPage) || 0,
            currentPage: Number(data.book.currentPage) || 0,
            totalPages: Number(data.book.totalPages) || 100,
            startDate: data.book.startDate || todayKey(),
            deadline: data.book.deadline || todayKey(),
            status: Number(data.book.currentPage) >= Number(data.book.totalPages) ? "completed" : "reading",
            finishedDate: null,
            rating: 0,
            notes: "",
            history: Array.isArray(data.book.history)
              ? data.book.history.map((h) => ({
                  id: `bh-${makeId()}`,
                  date: h.date,
                  page: Number(h.page || 0),
                  note: ""
                }))
              : []
          });
        }
      }

      // Seed Q1 2027 Reading Plan once
      Q1_2027_BOOKS.forEach((tpl) => {
        const exists = data.books.some(
          (b) => b.title.toLowerCase() === tpl.title.toLowerCase()
        );
        if (!exists) {
          data.books.push({
            id: `b-${makeId()}`,
            ...tpl,
            finishedDate: null,
            rating: 0,
            history: tpl.currentPage > tpl.startPage
              ? [{ id: `bh-${makeId()}`, date: todayKey(), page: tpl.currentPage, note: "Starting point" }]
              : []
          });
        }
      });

      data.booksSeedVersion = 2;
      saveData();
    } else if (Number(data.booksSeedVersion) < 2) {
      const confessions = data.books.find(
        (b) => b.title.toLowerCase() === "confessions"
      );
      if (confessions && Number(confessions.currentPage) === 0 && !(confessions.history || []).length) {
        confessions.currentPage = 60;
        confessions.status = "reading";
        confessions.history = [
          { id: `bh-${makeId()}`, date: todayKey(), page: 60, note: "Starting point" }
        ];
      }
      data.booksSeedVersion = 2;
      saveData();
    }

    return data.books;
  }

  function getActiveBook(books) {
    if (!books.length) return null;
    const data = getData();
    if (data.activeBookId) {
      const found = books.find((b) => b.id === data.activeBookId);
      if (found) return found;
    }
    const reading = books.find((b) => b.status === "reading");
    if (reading) return reading;
    const queued = [...books]
      .filter((b) => b.status === "queued")
      .sort((a, b) => (a.startDate || "").localeCompare(b.startDate || ""));
    return queued[0] || books[0];
  }

  function syncLegacyBook(book) {
    const data = getData();
    if (!book) return;
    data.book = {
      title: book.title,
      startPage: book.startPage,
      currentPage: book.currentPage,
      totalPages: book.totalPages,
      startDate: book.startDate,
      deadline: book.deadline,
      history: (book.history || []).map((h) => ({ date: h.date, page: h.page }))
    };
  }

  function formatMonthLabel(dateKey) {
    const dt = parseDateKey(dateKey);
    if (!dt) return "";
    return new Intl.DateTimeFormat(undefined, { month: "short", year: "numeric" }).format(dt);
  }

  function computeBookStats(book) {
    const today = todayKey();
    const startPage = Number(book.startPage) || 0;
    const currentPage = Number(book.currentPage) || 0;
    const totalPages = Math.max(1, Number(book.totalPages) || 1);
    const totalSpan = Math.max(1, totalPages - startPage);
    const pct = clamp(((currentPage - startPage) / totalSpan) * 100, 0, 100);
    const remainingPages = Math.max(0, totalPages - currentPage);

    const beforeStart = today < book.startDate;
    const planDaysTotal = Math.max(1, daysBetween(book.startDate, book.deadline) + 1);
    const daysLeft = beforeStart
      ? planDaysTotal
      : Math.max(1, daysBetween(today, book.deadline) + 1);
    const pagesPerDayNeeded = remainingPages > 0 ? Math.ceil(remainingPages / daysLeft) : 0;

    const plannedToday = beforeStart
      ? startPage
      : Math.round(
          plannedValueForDate({
            startValue: startPage,
            goalValue: totalPages,
            startDate: book.startDate,
            goalDate: book.deadline,
            currentDate: today
          })
        );

    const delta = currentPage - plannedToday;

    // Estimate finish date from actual pace once reading has started
    let estFinishLabel = "—";
    if (book.status === "completed" || currentPage >= totalPages) {
      estFinishLabel = "Finished ✓";
    } else if (beforeStart) {
      estFinishLabel = `Starts ${formatLongDate(book.startDate)}`;
    } else {
      const readSoFar = Math.max(0, currentPage - startPage);
      const elapsedDays = Math.max(1, daysBetween(book.startDate, today) + 1);
      if (readSoFar > 0) {
        const pace = readSoFar / elapsedDays;
        const projDays = Math.ceil(remainingPages / pace);
        const estDate = new Date();
        estDate.setDate(estDate.getDate() + projDays);
        estFinishLabel = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(estDate);
      } else {
        estFinishLabel = `Need ${pagesPerDayNeeded}/day`;
      }
    }

    let badgeText = "Up next";
    let badgeClass = "book-status-queued";
    if (book.status === "completed" || currentPage >= totalPages) {
      badgeText = "Completed ✓";
      badgeClass = "book-status-done";
    } else if (beforeStart) {
      badgeText = `Starts ${formatMonthLabel(book.startDate)}`;
      badgeClass = "book-status-queued";
    } else if (delta > 0) {
      badgeText = `${delta} pp ahead`;
      badgeClass = "book-status-ahead";
    } else if (delta < 0) {
      badgeText = `${Math.abs(delta)} pp behind`;
      badgeClass = "book-status-behind";
    } else {
      badgeText = "On pace";
      badgeClass = "book-status-ahead";
    }

    return {
      startPage,
      currentPage,
      totalPages,
      pct,
      remainingPages,
      pagesPerDayNeeded,
      plannedToday,
      delta,
      estFinishLabel,
      badgeText,
      badgeClass,
      beforeStart
    };
  }

  function renderBookChart(book) {
    if (!chartCanvas || !chartContainer) return;
    const isVisible = document.querySelector('[data-panel="personal"]')?.classList.contains("active");
    if (!book || !book.totalPages || !book.startDate || !book.deadline) {
      chartContainer.hidden = true;
      return;
    }
    chartContainer.hidden = false;
    if (!isVisible) return;

    const isDark = document.documentElement.classList.contains("dark");
    const width = Math.max(260, chartCanvas.clientWidth || 340);
    const height = Math.max(210, chartCanvas.clientHeight || 240);
    const dpr = window.devicePixelRatio || 1;
    chartCanvas.width = Math.round(width * dpr);
    chartCanvas.height = Math.round(height * dpr);
    const ctx = chartCanvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const startMs = parseDateKey(book.startDate).getTime();
    const endMs = Math.max(startMs + 86400000, parseDateKey(book.deadline).getTime());
    const startPage = Number(book.startPage) || 0;
    const totalPages = Math.max(startPage + 1, Number(book.totalPages) || 1);

    const pad = { top: 28, right: 16, bottom: 32, left: 46 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const xForMs = (ms) => pad.left + clamp((ms - startMs) / (endMs - startMs), 0, 1) * plotW;
    const yForP = (p) => pad.top + ((totalPages - p) / (totalPages - startPage)) * plotH;

    // Title
    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = isDark ? "#f2f2f7" : "#1c1c1e";
    ctx.textAlign = "left";
    ctx.fillText("Actual vs. planned reading pace", pad.left, 16);

    // Grid & Y labels
    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.strokeStyle = isDark ? "#2c2c2e" : "#e5e5ea";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i += 1) {
      const val = startPage + ((totalPages - startPage) * i) / 4;
      const y = yForP(val);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();
      ctx.fillStyle = isDark ? "#98989d" : "#6e6e73";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(String(Math.round(val)), pad.left - 8, y);
    }

    // Planned dashed line (orange)
    ctx.save();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = "#ff7a00";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(xForMs(startMs), yForP(startPage));
    ctx.lineTo(xForMs(endMs), yForP(totalPages));
    ctx.stroke();
    ctx.restore();

    // Today marker (if within book window)
    const todayMs = parseDateKey(todayKey()).getTime();
    if (todayMs >= startMs && todayMs <= endMs) {
      const tx = xForMs(todayMs);
      ctx.save();
      ctx.setLineDash([2, 3]);
      ctx.strokeStyle = isDark ? "rgba(242,242,247,0.45)" : "rgba(28,28,30,0.4)";
      ctx.beginPath();
      ctx.moveTo(tx, pad.top);
      ctx.lineTo(tx, pad.top + plotH);
      ctx.stroke();
      ctx.restore();
    }

    // Actual progress points
    const hist = [...(book.history || [])]
      .filter((h) => h.date && Number.isFinite(Number(h.page)))
      .sort((a, b) => a.date.localeCompare(b.date));

    const pts = [{ date: book.startDate, page: startPage }];
    hist.forEach((h) => pts.push({ date: h.date, page: Number(h.page) }));
    if (pts.length === 1 && Number(book.currentPage) > startPage) {
      pts.push({ date: todayKey(), page: Number(book.currentPage) });
    }

    ctx.strokeStyle = isDark ? "#5ea0ff" : "#3478f6";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    pts.forEach((pt, idx) => {
      const x = xForMs(parseDateKey(pt.date).getTime());
      const y = yForP(clamp(pt.page, startPage, totalPages));
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.fillStyle = isDark ? "#5ea0ff" : "#3478f6";
    pts.slice(1).forEach((pt) => {
      ctx.beginPath();
      ctx.arc(xForMs(parseDateKey(pt.date).getTime()), yForP(clamp(pt.page, startPage, totalPages)), 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // X labels
    const fmtD = (ds) => {
      const p = ds.split("-");
      return p.length === 3 ? `${Number(p[1])}/${Number(p[2])}` : ds;
    };
    ctx.fillStyle = isDark ? "#98989d" : "#6e6e73";
    ctx.textBaseline = "top";
    ctx.textAlign = "left";
    ctx.fillText(fmtD(book.startDate), pad.left, height - pad.bottom + 8);
    ctx.textAlign = "right";
    ctx.fillText(fmtD(book.deadline), width - pad.right, height - pad.bottom + 8);
  }

  function openBookDialog(book = null) {
    if (!dialog || !form) return;
    form.reset();
    if (book) {
      if (dialogHeading) dialogHeading.textContent = "Edit book";
      if (idInput) idInput.value = book.id;
      if (titleInput) titleInput.value = book.title || "";
      if (authorInput) authorInput.value = book.author || "";
      if (startPageInput) startPageInput.value = String(book.startPage ?? 0);
      if (currentPageInput) currentPageInput.value = String(book.currentPage ?? 0);
      if (totalPagesInput) totalPagesInput.value = String(book.totalPages ?? 300);
      if (startDateInput) startDateInput.value = book.startDate || todayKey();
      if (deadlineInput) deadlineInput.value = book.deadline || todayKey();
      if (statusInput) statusInput.value = book.status || "reading";
      if (ratingInput) ratingInput.value = String(book.rating || 0);
      if (notesInput) notesInput.value = book.notes || "";
    } else {
      if (dialogHeading) dialogHeading.textContent = "Add book";
      if (idInput) idInput.value = "";
      if (startPageInput) startPageInput.value = "0";
      if (currentPageInput) currentPageInput.value = "0";
      if (totalPagesInput) totalPagesInput.value = "300";
      const now = new Date();
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      if (startDateInput) startDateInput.value = todayKey();
      if (deadlineInput) deadlineInput.value = dateKeyFromDate(endOfMonth);
      if (statusInput) statusInput.value = "queued";
      if (ratingInput) ratingInput.value = "0";
    }
    if (!dialog.open) dialog.showModal();
  }

  function logReadingPages(book, date, page, note = "") {
    if (!book) return;
    const clampedPage = clamp(Math.round(page), Number(book.startPage) || 0, Number(book.totalPages) || page);
    if (!Array.isArray(book.history)) book.history = [];

    book.history.push({
      id: `bh-${makeId()}`,
      date: date || todayKey(),
      page: clampedPage,
      note: String(note || "").trim()
    });
    book.currentPage = Math.max(Number(book.currentPage) || 0, clampedPage);
    if (book.currentPage >= Number(book.totalPages)) {
      book.status = "completed";
      book.finishedDate = book.finishedDate || date || todayKey();
    } else if (book.status === "queued") {
      book.status = "reading";
    }

    syncLegacyBook(book);
    saveData();
    renderBooks();
  }

  function renderBooks() {
    const books = ensureBooksData();
    const active = getActiveBook(books);

    // 1. Spotlight card
    if (spotlightEl) {
      if (!active) {
        spotlightEl.innerHTML = `<p class="secondary-text">No books in your library yet. Click <strong>+ Add book</strong> to build your reading plan.</p>`;
      } else {
        const st = computeBookStats(active);
        spotlightEl.innerHTML = `
          <div class="book-spotlight-head">
            <div>
              <span class="book-status-pill ${st.badgeClass}">${escapeHtml(st.badgeText)}</span>
              <h4 class="book-spotlight-title">${escapeHtml(active.title)}</h4>
              ${active.author ? `<p class="book-spotlight-author">${escapeHtml(active.author)} · ${escapeHtml(formatMonthLabel(active.startDate))}</p>` : `<p class="book-spotlight-author">${escapeHtml(formatMonthLabel(active.startDate))}</p>`}
            </div>
            <button type="button" class="workout-edit-btn" id="spotlight-edit-book">Edit</button>
          </div>
          <div class="progress-track" style="margin: 10px 0 6px;">
            <div class="progress-fill" style="width: ${st.pct.toFixed(1)}%;"></div>
          </div>
          <p class="secondary-text" style="margin: 0 0 12px; font-size: 12px;">
            ${Math.round(st.pct)}% complete · ${st.remainingPages} pages left (${escapeHtml(formatLongDate(active.startDate))} – ${escapeHtml(formatLongDate(active.deadline))})
          </p>
          <div class="book-kpi-grid">
            <div class="clockin-stat"><strong>${st.currentPage} / ${st.totalPages}</strong><small>Current page</small></div>
            <div class="clockin-stat"><strong>${st.pagesPerDayNeeded} pp/d</strong><small>Pace needed</small></div>
            <div class="clockin-stat"><strong>p. ${st.plannedToday}</strong><small>Planned today</small></div>
            <div class="clockin-stat"><strong>${escapeHtml(st.estFinishLabel)}</strong><small>Est. finish</small></div>
          </div>
        `;
        spotlightEl.querySelector("#spotlight-edit-book")?.addEventListener("click", () => openBookDialog(active));
      }
    }

    if (logDateInput && !logDateInput.value) logDateInput.value = todayKey();
    if (logPageInput && active) {
      logPageInput.placeholder = String(active.currentPage || 0);
      logPageInput.max = String(active.totalPages || 9999);
    }
    if (quickLogForm) quickLogForm.hidden = !active;

    renderBookChart(active);

    // 2. Roadmap (Reading & Queued)
    if (roadmapEl) {
      const upcoming = [...books]
        .filter((b) => b.status !== "completed")
        .sort((a, b) => (a.startDate || "").localeCompare(b.startDate || ""));

      roadmapEl.innerHTML = "";
      if (!upcoming.length) {
        roadmapEl.innerHTML = `<p class="secondary-text" style="margin: 6px 0;">All books completed! Add your next read.</p>`;
      } else {
        upcoming.forEach((book) => {
          const st = computeBookStats(book);
          const isActive = active && book.id === active.id;
          const card = document.createElement("div");
          card.className = `book-roadmap-card${isActive ? " is-active" : ""}`;
          card.innerHTML = `
            <div class="book-roadmap-top">
              <div>
                <div class="book-roadmap-meta">
                  <span class="book-month-tag">${escapeHtml(formatMonthLabel(book.startDate))}</span>
                  <span class="book-status-pill ${st.badgeClass}">${escapeHtml(st.badgeText)}</span>
                </div>
                <strong class="book-roadmap-title">${escapeHtml(book.title)}</strong>
                <div class="secondary-text" style="font-size: 12px;">
                  ${book.author ? escapeHtml(book.author) + " · " : ""}${st.currentPage}/${st.totalPages} pp · ${st.pagesPerDayNeeded} pp/day target
                </div>
              </div>
            </div>
            <div class="progress-track" style="margin: 8px 0;">
              <div class="progress-fill" style="width: ${st.pct.toFixed(1)}%;"></div>
            </div>
            <div class="book-roadmap-actions">
              ${isActive ? `<span class="book-active-label">Active</span>` : `<button type="button" class="secondary-button" data-action="activate">Focus</button>`}
              <button type="button" class="secondary-button" data-action="edit">Edit</button>
              <button type="button" class="secondary-button" data-action="finish">Finish</button>
              <button type="button" class="live-set-remove" data-action="delete" title="Delete book">×</button>
            </div>
          `;
          card.querySelector('[data-action="activate"]')?.addEventListener("click", () => {
            getData().activeBookId = book.id;
            if (book.status === "queued") book.status = "reading";
            syncLegacyBook(book);
            saveData();
            renderBooks();
          });
          card.querySelector('[data-action="edit"]')?.addEventListener("click", () => openBookDialog(book));
          card.querySelector('[data-action="finish"]')?.addEventListener("click", () => {
            book.currentPage = Number(book.totalPages);
            book.status = "completed";
            book.finishedDate = todayKey();
            saveData();
            renderBooks();
          });
          card.querySelector('[data-action="delete"]')?.addEventListener("click", () => {
            if (!window.confirm(`Remove "${book.title}" from your reading plan?`)) return;
            const data = getData();
            data.books = data.books.filter((b) => b.id !== book.id);
            if (data.activeBookId === book.id) data.activeBookId = null;
            saveData();
            renderBooks();
          });
          roadmapEl.appendChild(card);
        });
      }
    }

    // 3. Reading Session History (for active book)
    if (historyEl) {
      const hist = [...(active?.history || [])].sort((a, b) => (b.date || "").localeCompare(a.date || "")).slice(0, 12);
      historyEl.innerHTML = "";
      if (!hist.length) {
        historyEl.innerHTML = `<p class="secondary-text" style="margin: 4px 0; font-size: 13px;">No reading sessions logged for this book yet.</p>`;
      } else {
        // Compute page deltas chronologically
        const asc = [...(active.history || [])].sort((a, b) => (a.date || "").localeCompare(b.date || ""));
        const deltaMap = new Map();
        let prevPage = Number(active.startPage) || 0;
        asc.forEach((h) => {
          deltaMap.set(h.id || `${h.date}-${h.page}`, Math.max(0, Number(h.page) - prevPage));
          prevPage = Math.max(prevPage, Number(h.page));
        });

        hist.forEach((entry) => {
          const d = deltaMap.get(entry.id || `${entry.date}-${entry.page}`) || 0;
          const row = document.createElement("div");
          row.className = "book-history-row";
          const left = document.createElement("div");
          left.innerHTML = `<strong>p. ${entry.page}</strong>${d > 0 ? ` <span class="book-delta-pill">+${d} pp</span>` : ""} <span class="secondary-text">· ${escapeHtml(formatLongDate(entry.date))}</span>${entry.note ? `<div class="book-history-note">${escapeHtml(entry.note)}</div>` : ""}`;
          const del = document.createElement("button");
          del.type = "button";
          del.className = "live-set-remove";
          del.textContent = "×";
          del.title = "Delete session";
          del.addEventListener("click", () => {
            active.history = (active.history || []).filter((h) => h !== entry);
            const maxHistPage = active.history.length
              ? Math.max(...active.history.map((h) => Number(h.page || 0)))
              : Number(active.startPage || 0);
            active.currentPage = maxHistPage;
            if (active.currentPage < Number(active.totalPages) && active.status === "completed") {
              active.status = "reading";
            }
            syncLegacyBook(active);
            saveData();
            renderBooks();
          });
          row.appendChild(left);
          row.appendChild(del);
          historyEl.appendChild(row);
        });
      }
    }

    // 4. Completed Shelf
    if (finishedEl) {
      const doneBooks = [...books]
        .filter((b) => b.status === "completed")
        .sort((a, b) => (b.finishedDate || b.deadline || "").localeCompare(a.finishedDate || a.deadline || ""));
      finishedEl.innerHTML = "";
      if (!doneBooks.length) {
        finishedEl.innerHTML = `<p class="secondary-text" style="margin: 4px 0; font-size: 13px;">Finished books will appear on your shelf here.</p>`;
      } else {
        doneBooks.forEach((book) => {
          const stars = book.rating ? "★".repeat(Number(book.rating)) + "☆".repeat(5 - Number(book.rating)) : "";
          const row = document.createElement("div");
          row.className = "book-finished-row";
          row.innerHTML = `
            <div>
              <strong>${escapeHtml(book.title)}</strong>
              <div class="secondary-text" style="font-size: 12px;">
                ${book.author ? escapeHtml(book.author) + " · " : ""}${book.totalPages} pp${book.finishedDate ? " · Finished " + escapeHtml(formatLongDate(book.finishedDate)) : ""}${stars ? ` · <span class="book-stars">${stars}</span>` : ""}
              </div>
              ${book.notes ? `<div class="book-history-note">${escapeHtml(book.notes)}</div>` : ""}
            </div>
            <button type="button" class="workout-edit-btn">Edit</button>
          `;
          row.querySelector("button")?.addEventListener("click", () => openBookDialog(book));
          finishedEl.appendChild(row);
        });
      }
    }
  }

  // Event listeners
  addBookBtn?.addEventListener("click", () => openBookDialog(null));
  cancelBtn?.addEventListener("click", () => dialog?.close());

  quickLogForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const books = ensureBooksData();
    const active = getActiveBook(books);
    if (!active) return;
    const page = Number(logPageInput?.value);
    if (!Number.isFinite(page) || page < 0) return;
    logReadingPages(active, logDateInput?.value || todayKey(), page, logNoteInput?.value || "");
    if (logPageInput) logPageInput.value = "";
    if (logNoteInput) logNoteInput.value = "";
  });

  quickAddBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const books = ensureBooksData();
      const active = getActiveBook(books);
      if (!active) return;
      const bump = Number(btn.dataset.bookBump || 10);
      logReadingPages(active, logDateInput?.value || todayKey(), (Number(active.currentPage) || 0) + bump, "");
    });
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = getData();
    ensureBooksData();
    const id = idInput?.value;
    const title = titleInput?.value.trim() || "";
    if (!title) return;

    const payload = {
      title,
      author: authorInput?.value.trim() || "",
      startPage: Math.max(0, Number(startPageInput?.value || 0)),
      currentPage: Math.max(0, Number(currentPageInput?.value || 0)),
      totalPages: Math.max(1, Number(totalPagesInput?.value || 100)),
      startDate: startDateInput?.value || todayKey(),
      deadline: deadlineInput?.value || todayKey(),
      status: statusInput?.value || "queued",
      rating: clamp(Number(ratingInput?.value || 0), 0, 5),
      notes: notesInput?.value.trim() || ""
    };

    if (id) {
      const existing = data.books.find((b) => b.id === id);
      if (existing) {
        Object.assign(existing, payload);
        if (payload.status === "completed" && !existing.finishedDate) {
          existing.finishedDate = todayKey();
          existing.currentPage = existing.totalPages;
        }
        if (data.activeBookId === existing.id) syncLegacyBook(existing);
      }
    } else {
      const newBook = {
        id: `b-${makeId()}`,
        ...payload,
        finishedDate: payload.status === "completed" ? todayKey() : null,
        history: payload.currentPage > payload.startPage
          ? [{ id: `bh-${makeId()}`, date: todayKey(), page: payload.currentPage, note: "" }]
          : []
      };
      data.books.push(newBook);
      if (payload.status === "reading") {
        data.activeBookId = newBook.id;
        syncLegacyBook(newBook);
      }
    }

    saveData();
    dialog?.close();
    renderBooks();
  });

  renderBooks();
  return { renderBooks, renderBookChart: () => renderBookChart(getActiveBook(ensureBooksData())) };
}
