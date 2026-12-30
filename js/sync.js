// Two-way Google Drive Cloud Sync module (via Google Apps Script Web App)

export function initCloudSync({ storageKey, getData, setData, render }) {
  const SYNC_URL_KEY = "dialed-sync-url";
  const SYNC_TOKEN_KEY = "dialed-sync-token";
  const SYNC_AUTO_KEY = "dialed-sync-auto";
  const SYNC_LAST_KEY = "dialed-sync-last-at";

  const openBtn = document.querySelector("#cloud-sync-button");
  const mobileBtn = document.querySelector("#mobile-sync-button");
  const dialog = document.querySelector("#sync-dialog");
  const urlInput = document.querySelector("#sync-url-input");
  const tokenInput = document.querySelector("#sync-token-input");
  const autoInput = document.querySelector("#sync-auto-input");
  const statusEl = document.querySelector("#sync-status");
  const pushBtn = document.querySelector("#sync-push-button");
  const pullBtn = document.querySelector("#sync-pull-button");
  const clearBtn = document.querySelector("#sync-clear-button");
  const closeBtn = document.querySelector("#close-sync-button");

  let autoSyncTimer = null;
  let suppressAutoSync = false;
  let isSyncing = false;
  let lastAutoPullAt = 0;

  function setStatus(message, isError = false) {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.className = `sync-status${isError ? " is-error" : " secondary-text"}`;
  }

  function formatSyncTime(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    }).format(d);
  }

  function getConfig() {
    const url = (localStorage.getItem(SYNC_URL_KEY) || "").trim();
    const token = (localStorage.getItem(SYNC_TOKEN_KEY) || "").trim();
    const storedAuto = localStorage.getItem(SYNC_AUTO_KEY);
    return {
      url,
      token,
      auto: storedAuto === null ? Boolean(url && token) : storedAuto === "true",
      lastAt: localStorage.getItem(SYNC_LAST_KEY) || ""
    };
  }

  function saveConfigFromInputs() {
    const url = urlInput?.value.trim() || "";
    const token = tokenInput?.value.trim() || "";
    const auto = Boolean(autoInput?.checked);

    if (url) localStorage.setItem(SYNC_URL_KEY, url);
    if (token) localStorage.setItem(SYNC_TOKEN_KEY, token);
    localStorage.setItem(SYNC_AUTO_KEY, String(auto));

    return { url, token, auto };
  }

  function populateModal() {
    const cfg = getConfig();
    if (urlInput) urlInput.value = cfg.url;
    if (tokenInput) tokenInput.value = cfg.token;
    if (autoInput) autoInput.checked = cfg.auto;

    if (!cfg.url || !cfg.token) {
      setStatus("Enter your Apps Script Web App URL and Sync token to connect.");
    } else if (cfg.lastAt) {
      setStatus(`Last synced ${formatSyncTime(cfg.lastAt)}.`);
    } else {
      setStatus("Connected. Ready to push or pull.");
    }
  }

  async function callSync(url, token, action, extra = {}) {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ token, action, ...extra })
    });
    return res.json();
  }

  async function pushToCloud({ silent = false } = {}) {
    const cfg = silent ? getConfig() : saveConfigFromInputs();
    if (!cfg.url || !cfg.token) {
      if (!silent) setStatus("Please enter both your Web App URL and Sync token.", true);
      return;
    }
    if (silent && isSyncing) return;

    isSyncing = true;
    if (!silent) setStatus("Pushing to Google Drive...");

    try {
      const data = getData();
      const updatedAt = data.updatedAt || new Date().toISOString();
      data.updatedAt = updatedAt;
      const lastAt = localStorage.getItem(SYNC_LAST_KEY) || "";

      if (!silent && lastAt) {
        const remoteCheck = await callSync(cfg.url, cfg.token, "loadState");
        if (
          remoteCheck?.ok &&
          remoteCheck.updatedAt &&
          remoteCheck.updatedAt > lastAt &&
          remoteCheck.updatedAt > updatedAt
        ) {
          const proceed = window.confirm(
            `Cloud has newer data from ${formatSyncTime(remoteCheck.updatedAt)}. Overwrite it with this device?`
          );
          if (!proceed) {
            setStatus("Push cancelled. Pull to load newer cloud data.");
            return;
          }
        }
      }

      const result = await callSync(cfg.url, cfg.token, "saveState", {
        state: data,
        updatedAt
      });

      if (result?.ok) {
        const stamp = result.updatedAt || result.savedAt || updatedAt;
        localStorage.setItem(SYNC_LAST_KEY, stamp);
        if (!silent) setStatus(`Synced to Google Drive at ${formatSyncTime(stamp)}.`);
      } else if (!silent) {
        setStatus(`Sync failed: ${result?.error || "Unknown error"}`, true);
      }
    } catch (_) {
      if (!silent) {
        setStatus("Could not reach Apps Script. Check URL, token, and deployment access.", true);
      }
    } finally {
      isSyncing = false;
    }
  }

  async function pullFromCloud({ silent = false } = {}) {
    const cfg = silent ? getConfig() : saveConfigFromInputs();
    if (!cfg.url || !cfg.token) {
      if (!silent) setStatus("Please enter both your Web App URL and Sync token.", true);
      return;
    }
    if (silent && (isSyncing || autoSyncTimer !== null)) return;

    isSyncing = true;
    if (!silent) setStatus("Pulling from Google Drive...");

    try {
      const result = await callSync(cfg.url, cfg.token, "loadState");
      if (result?.ok && result.state && typeof result.state === "object") {
        const data = getData();
        const remoteUpdated = result.updatedAt || result.state.updatedAt || "";
        const localUpdated = data.updatedAt || "";

        if (silent && localUpdated && remoteUpdated && remoteUpdated <= localUpdated) {
          return;
        }
        if (silent && localUpdated && !remoteUpdated) {
          return;
        }

        suppressAutoSync = true;
        localStorage.setItem(storageKey, JSON.stringify(result.state));
        setData();
        const stamp = remoteUpdated || result.savedAt || new Date().toISOString();
        localStorage.setItem(SYNC_LAST_KEY, stamp);
        render();
        suppressAutoSync = false;
        if (!silent) setStatus(`Pulled data from ${formatSyncTime(stamp)}.`);
      } else if (!silent) {
        setStatus("No cloud backup found yet (or invalid token).", true);
      }
    } catch (_) {
      suppressAutoSync = false;
      if (!silent) setStatus("Could not pull from Apps Script. Check URL and token.", true);
    } finally {
      isSyncing = false;
    }
  }

  function queueAutoSync() {
    if (suppressAutoSync) return;
    const cfg = getConfig();
    if (!cfg.auto || !cfg.url || !cfg.token) return;
    window.clearTimeout(autoSyncTimer);
    autoSyncTimer = window.setTimeout(() => {
      autoSyncTimer = null;
      pushToCloud({ silent: true });
    }, 1500);
  }

  function maybeAutoPull(force = false) {
    const cfg = getConfig();
    if (!cfg.auto || !cfg.url || !cfg.token) return;
    if (!navigator.onLine) return;
    const now = Date.now();
    if (!force && now - lastAutoPullAt < 30000) return;
    lastAutoPullAt = now;
    pullFromCloud({ silent: true });
  }

  function openSyncDialog() {
    populateModal();
    if (dialog && !dialog.open) dialog.showModal();
  }

  openBtn?.addEventListener("click", openSyncDialog);
  mobileBtn?.addEventListener("click", openSyncDialog);
  pushBtn?.addEventListener("click", () => pushToCloud({ silent: false }));
  pullBtn?.addEventListener("click", () => pullFromCloud({ silent: false }));
  autoInput?.addEventListener("change", () => {
    saveConfigFromInputs();
    if (autoInput.checked) maybeAutoPull(true);
  });
  clearBtn?.addEventListener("click", () => {
    localStorage.removeItem(SYNC_URL_KEY);
    localStorage.removeItem(SYNC_TOKEN_KEY);
    localStorage.removeItem(SYNC_AUTO_KEY);
    localStorage.removeItem(SYNC_LAST_KEY);
    populateModal();
  });
  closeBtn?.addEventListener("click", () => dialog?.close());

  window.addEventListener("load", () => maybeAutoPull(true));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") maybeAutoPull(false);
  });
  window.addEventListener("focus", () => maybeAutoPull(false));

  return { queueAutoSync, maybeAutoPull };
}
