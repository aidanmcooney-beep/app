/**
 * My Life Productivity - School Email Backend
 * Google Apps Script
 *
 * Recipient: amcooney@asu.edu
 * Schedule: approximately 8:00 AM America/Phoenix every day.
 */

const CONFIG = {
  recipient: 'amcooney@asu.edu',
  timezone: 'America/Phoenix',
  hour: 8,
  nearMinute: 0,
  lookAheadDays: 7,
  senderName: 'My Life Productivity',
  spreadsheetName: 'My Life Productivity - School Reminder Data',
  sheetName: 'Responsibilities'
};

/**
 * RUN THIS ONCE from the Apps Script editor.
 * It creates the private data sheet, generates a sync token, and installs
 * the daily 8 AM Arizona trigger. Copy the token from the execution log.
 */
function setupEmailSystem() {
  const props = PropertiesService.getScriptProperties();
  let token = props.getProperty('SYNC_TOKEN');

  if (!token) {
    token = Utilities.getUuid() + Utilities.getUuid().replace(/-/g, '');
    props.setProperty('SYNC_TOKEN', token);
  }

  const spreadsheet = ensureSpreadsheet_();

  // Keep only one daily briefing trigger.
  ScriptApp.getProjectTriggers()
    .filter(trigger => trigger.getHandlerFunction() === 'sendDailySchoolBriefing')
    .forEach(trigger => ScriptApp.deleteTrigger(trigger));

  ScriptApp.newTrigger('sendDailySchoolBriefing')
    .timeBased()
    .atHour(CONFIG.hour)
    .nearMinute(CONFIG.nearMinute)
    .everyDays(1)
    .inTimezone(CONFIG.timezone)
    .create();

  console.log('SETUP COMPLETE');
  console.log('Recipient: ' + CONFIG.recipient);
  console.log('Time zone: ' + CONFIG.timezone);
  console.log('SYNC TOKEN: ' + token);
  console.log('Data sheet: ' + spreadsheet.getUrl());
  console.log('Next: Deploy > New deployment > Web app. Execute as Me; access Anyone.');

  return token;
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({
      ok: true,
      service: 'My Life Productivity School Briefing'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData && e.postData.contents ? e.postData.contents : '{}');
    verifyToken_(payload.token);

    if (payload.action === 'sync' || payload.action === 'test') {
      syncResponsibilities_(payload.responsibilities || [], payload.syncedAt || new Date().toISOString());
    }

    if (payload.action === 'test') {
      sendSchoolBriefing_(true);
    }

    if (payload.action === 'saveState') {
      const savedAt = new Date().toISOString();
      const updatedAt = payload.updatedAt || savedAt;
      const envelope = saveDialedState_(payload.state || {}, updatedAt, savedAt);
      return jsonResponse_({
        ok: true,
        action: 'saveState',
        storage: 'drive',
        savedAt: envelope.savedAt,
        updatedAt: envelope.updatedAt
      });
    }

    if (payload.action === 'loadState') {
      const envelope = loadDialedState_();
      return jsonResponse_({
        ok: true,
        action: 'loadState',
        storage: envelope ? envelope.storage : 'none',
        state: envelope ? envelope.state : null,
        updatedAt: envelope ? envelope.updatedAt : null,
        savedAt: envelope ? envelope.savedAt : null
      });
    }

    return jsonResponse_({ ok: true, action: payload.action || 'sync' });
  } catch (error) {
    console.error(error);
    return jsonResponse_({ ok: false, error: String(error.message || error) });
  }
}

function getOrCreateDialedStateFile_() {
  const props = PropertiesService.getScriptProperties();
  const existingId = props.getProperty('DIALED_STATE_FILE_ID');

  if (existingId) {
    try {
      const file = DriveApp.getFileById(existingId);
      if (!file.isTrashed()) {
        return file;
      }
    } catch (error) {
      console.warn('Stored state file unavailable; creating a new one.');
    }
  }

  const fileName = 'dialed-state.json';
  const existingFiles = DriveApp.getFilesByName(fileName);
  if (existingFiles.hasNext()) {
    const file = existingFiles.next();
    props.setProperty('DIALED_STATE_FILE_ID', file.getId());
    return file;
  }

  const created = DriveApp.createFile(fileName, '{}', MimeType.PLAIN_TEXT);
  props.setProperty('DIALED_STATE_FILE_ID', created.getId());
  return created;
}

function saveDialedState_(state, updatedAt, savedAt) {
  const file = getOrCreateDialedStateFile_();
  const envelope = {
    version: 2,
    updatedAt: updatedAt,
    savedAt: savedAt,
    state: state
  };

  file.setContent(JSON.stringify(envelope));

  // Clear legacy 9 KB PropertiesService entry after migrating to Drive.
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty('DIALED_STATE')) {
    props.deleteProperty('DIALED_STATE');
  }
  props.setProperty('DIALED_STATE_UPDATED_AT', updatedAt);

  return envelope;
}

function loadDialedState_() {
  const props = PropertiesService.getScriptProperties();
  const existingId = props.getProperty('DIALED_STATE_FILE_ID');

  if (existingId) {
    try {
      const file = DriveApp.getFileById(existingId);
      if (!file.isTrashed()) {
        const raw = file.getBlob().getDataAsString();
        if (raw && raw.trim() && raw.trim() !== '{}') {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object' && parsed.state) {
            return {
              storage: 'drive',
              state: parsed.state,
              updatedAt: parsed.updatedAt || null,
              savedAt: parsed.savedAt || null
            };
          }
          return {
            storage: 'drive',
            state: parsed,
            updatedAt: props.getProperty('DIALED_STATE_UPDATED_AT') || null,
            savedAt: null
          };
        }
      }
    } catch (error) {
      console.warn('Could not read Drive state file:', error);
    }
  }

  // Fallback migration from legacy PropertiesService storage.
  const legacyRaw = props.getProperty('DIALED_STATE');
  if (legacyRaw) {
    return {
      storage: 'properties-legacy',
      state: JSON.parse(legacyRaw),
      updatedAt: props.getProperty('DIALED_STATE_UPDATED_AT') || null,
      savedAt: null
    };
  }

  return null;
}

function verifyToken_(token) {
  const expected = PropertiesService.getScriptProperties().getProperty('SYNC_TOKEN');
  if (!expected || !token || token !== expected) {
    throw new Error('Invalid sync token.');
  }
}

function jsonResponse_(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

function ensureSpreadsheet_() {
  const props = PropertiesService.getScriptProperties();
  const existingId = props.getProperty('SPREADSHEET_ID');
  let spreadsheet = null;

  if (existingId) {
    try {
      spreadsheet = SpreadsheetApp.openById(existingId);
    } catch (error) {
      console.warn('Stored spreadsheet could not be opened; creating a new one.');
    }
  }

  if (!spreadsheet) {
    spreadsheet = SpreadsheetApp.create(CONFIG.spreadsheetName);
    props.setProperty('SPREADSHEET_ID', spreadsheet.getId());
  }

  let sheet = spreadsheet.getSheetByName(CONFIG.sheetName);
  if (!sheet) {
    sheet = spreadsheet.getSheets()[0];
    sheet.setName(CONFIG.sheetName);
  }

  const headers = [
    'Synced At', 'Type', 'Class ID', 'Class Name', 'Assignment ID',
    'Assignment', 'Item ID', 'Responsibility', 'Deadline', 'Final Deadline'
  ];

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  }

  return spreadsheet;
}

function syncResponsibilities_(responsibilities, syncedAt) {
  const spreadsheet = ensureSpreadsheet_();
  const sheet = spreadsheet.getSheetByName(CONFIG.sheetName);
  const headers = 10;

  if (sheet.getLastRow() > 1) {
    sheet.getRange(2, 1, sheet.getLastRow() - 1, headers).clearContent();
  }

  const rows = responsibilities
    .filter(item => item && item.deadline && item.title)
    .map(item => [
      syncedAt,
      item.type || '',
      item.classId || '',
      item.className || '',
      item.assignmentId || '',
      item.assignmentTitle || '',
      item.id || '',
      item.title || '',
      item.deadline || '',
      item.finalDeadline || ''
    ]);

  if (rows.length) {
    sheet.getRange(2, 1, rows.length, headers).setValues(rows);
  }

  PropertiesService.getScriptProperties().setProperty('LAST_SYNC_AT', syncedAt);
}

function readResponsibilities_() {
  const spreadsheet = ensureSpreadsheet_();
  const sheet = spreadsheet.getSheetByName(CONFIG.sheetName);
  if (sheet.getLastRow() < 2) return [];

  return sheet.getRange(2, 1, sheet.getLastRow() - 1, 10).getValues()
    .map(row => ({
      syncedAt: row[0],
      type: row[1],
      classId: row[2],
      className: row[3],
      assignmentId: row[4],
      assignmentTitle: row[5],
      id: row[6],
      title: row[7],
      deadline: String(row[8] || ''),
      finalDeadline: String(row[9] || '')
    }))
    .filter(item => /^\d{4}-\d{2}-\d{2}$/.test(item.deadline))
    .sort((a, b) => a.deadline.localeCompare(b.deadline) || a.className.localeCompare(b.className));
}

function sendDailySchoolBriefing() {
  sendSchoolBriefing_(false);
}

function sendSchoolBriefing_(isTest) {
  const items = readResponsibilities_();
  const today = Utilities.formatDate(new Date(), CONFIG.timezone, 'yyyy-MM-dd');
  const tomorrow = addDaysKey_(today, 1);
  const sevenDaysOut = addDaysKey_(today, CONFIG.lookAheadDays);

  const groups = {
    overdue: items.filter(item => item.deadline < today),
    today: items.filter(item => item.deadline === today),
    tomorrow: items.filter(item => item.deadline === tomorrow),
    upcoming: items.filter(item => item.deadline > tomorrow && item.deadline <= sevenDaysOut)
  };

  const dateLabel = Utilities.formatDate(new Date(), CONFIG.timezone, 'EEEE, MMMM d');
  const subject = buildSubject_(groups, isTest);
  const htmlBody = buildHtmlEmail_(groups, dateLabel, isTest);
  const textBody = buildTextEmail_(groups, dateLabel, isTest);

  MailApp.sendEmail({
    to: CONFIG.recipient,
    subject,
    body: textBody,
    htmlBody,
    name: CONFIG.senderName
  });
}

function buildSubject_(groups, isTest) {
  const parts = [];
  if (groups.overdue.length) parts.push(groups.overdue.length + ' overdue');
  if (groups.today.length) parts.push(groups.today.length + ' due today');
  if (groups.tomorrow.length) parts.push(groups.tomorrow.length + ' tomorrow');

  const summary = parts.length ? parts.join(', ') : 'No immediate deadlines';
  return (isTest ? '[Test] ' : '') + 'School Briefing — ' + summary;
}

function buildHtmlEmail_(groups, dateLabel, isTest) {
  const totalNext7 = groups.tomorrow.length + groups.upcoming.length;
  const hasAnything = groups.overdue.length || groups.today.length || totalNext7;
  const lastSync = PropertiesService.getScriptProperties().getProperty('LAST_SYNC_AT');

  const section = (title, items, accent) => {
    if (!items.length) return '';
    return `
      <div style="margin:18px 0 0;">
        <div style="font-size:11px;font-weight:800;letter-spacing:.08em;color:${accent};text-transform:uppercase;margin-bottom:7px;">${escapeHtml_(title)} · ${items.length}</div>
        <div style="border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;background:#fff;">
          ${items.map((item, index) => `
            <div style="padding:11px 13px;${index ? 'border-top:1px solid #eef0f2;' : ''}">
              <div style="font-size:14px;font-weight:700;color:#111827;line-height:1.3;">${escapeHtml_(item.title)}</div>
              <div style="font-size:12px;color:#6b7280;margin-top:3px;line-height:1.35;">
                ${escapeHtml_(item.className || 'School')}${item.type === 'subdeadline' && item.assignmentTitle ? ' · ' + escapeHtml_(item.assignmentTitle) : ''}
                <span style="white-space:nowrap;"> · ${escapeHtml_(formatDeadline_(item.deadline, todayKeyArizona_()))}</span>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  };

  return `<!doctype html>
  <html><body style="margin:0;padding:0;background:#f4f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#111827;">
    <div style="max-width:620px;margin:0 auto;padding:24px 14px;">
      <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:18px;overflow:hidden;box-shadow:0 4px 18px rgba(0,0,0,.04);">
        <div style="padding:20px 22px;background:#173f73;color:#ffffff;">
          <div style="font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;opacity:.8;">${isTest ? 'Test · ' : ''}My Life Productivity</div>
          <div style="font-size:22px;font-weight:750;margin-top:5px;">School Briefing</div>
          <div style="font-size:13px;opacity:.85;margin-top:3px;">${escapeHtml_(dateLabel)}</div>
        </div>

        <div style="padding:18px 22px 22px;">
          <div style="display:table;width:100%;table-layout:fixed;border-spacing:7px 0;margin:0 -7px;">
            ${summaryCell_(groups.overdue.length, 'Overdue', groups.overdue.length ? '#b42318' : '#374151')}
            ${summaryCell_(groups.today.length, 'Today', groups.today.length ? '#b45309' : '#374151')}
            ${summaryCell_(totalNext7, 'Next 7 days', '#1d4f9e')}
          </div>

          ${hasAnything ? '' : '<div style="margin-top:18px;padding:15px;border-radius:12px;background:#eefbf2;color:#176b2a;font-size:14px;font-weight:650;">No overdue work or deadlines in the next 7 days.</div>'}
          ${section('Overdue', groups.overdue, '#b42318')}
          ${section('Due today', groups.today, '#b45309')}
          ${section('Tomorrow', groups.tomorrow, '#9a6700')}
          ${section('Next few days', groups.upcoming, '#1d4f9e')}

          <div style="margin-top:20px;padding-top:13px;border-top:1px solid #eef0f2;color:#9ca3af;font-size:10px;line-height:1.4;">
            Daily briefing scheduled for approximately 8:00 AM Arizona time.${lastSync ? ' Last app sync: ' + escapeHtml_(lastSync) + '.' : ''}
          </div>
        </div>
      </div>
    </div>
  </body></html>`;
}

function summaryCell_(count, label, color) {
  return `<div style="display:table-cell;width:33.33%;padding:11px 6px;text-align:center;background:#f7f8fa;border-radius:11px;">
    <div style="font-size:20px;font-weight:800;color:${color};">${count}</div>
    <div style="font-size:10px;color:#6b7280;margin-top:2px;">${escapeHtml_(label)}</div>
  </div>`;
}

function buildTextEmail_(groups, dateLabel, isTest) {
  const lines = [
    (isTest ? 'TEST — ' : '') + 'SCHOOL BRIEFING',
    dateLabel,
    ''
  ];

  const add = (label, items) => {
    if (!items.length) return;
    lines.push(label.toUpperCase());
    items.forEach(item => {
      const parent = item.type === 'subdeadline' && item.assignmentTitle ? ' — ' + item.assignmentTitle : '';
      lines.push('• ' + item.title + ' | ' + (item.className || 'School') + parent + ' | ' + formatDeadline_(item.deadline, todayKeyArizona_()));
    });
    lines.push('');
  };

  add('Overdue', groups.overdue);
  add('Due today', groups.today);
  add('Tomorrow', groups.tomorrow);
  add('Next few days', groups.upcoming);

  if (lines.length <= 3) lines.push('No overdue work or deadlines in the next 7 days.');
  return lines.join('\n');
}

function todayKeyArizona_() {
  return Utilities.formatDate(new Date(), CONFIG.timezone, 'yyyy-MM-dd');
}

function addDaysKey_(dateKey, days) {
  const parts = dateKey.split('-').map(Number);
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2] + days, 12, 0, 0));
  return Utilities.formatDate(date, 'UTC', 'yyyy-MM-dd');
}

function formatDeadline_(deadline, today) {
  if (deadline < today) {
    const days = dayDiff_(deadline, today);
    return days === 1 ? '1 day overdue' : days + ' days overdue';
  }
  if (deadline === today) return 'Due today';
  const tomorrow = addDaysKey_(today, 1);
  if (deadline === tomorrow) return 'Due tomorrow';
  return Utilities.formatDate(parseDateKey_(deadline), 'UTC', 'EEE, MMM d');
}

function dayDiff_(startKey, endKey) {
  return Math.round((parseDateKey_(endKey).getTime() - parseDateKey_(startKey).getTime()) / 86400000);
}

function parseDateKey_(dateKey) {
  const parts = dateKey.split('-').map(Number);
  return new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], 12, 0, 0));
}

function escapeHtml_(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function authorizeDrive() {
  getOrCreateDialedStateFile_();
  console.log('Drive authorized!');
}
