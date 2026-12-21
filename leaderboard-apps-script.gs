const SHEET_NAME = 'Scores';

function doGet(e) {
  const params = e && e.parameter ? e.parameter : {};
  if (params.score !== undefined) {
    return addScore(params);
  }

  return showLeaderboard(params.mode || '', params.date || todayKey());
}

function todayKey() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function getSheet() {
  const properties = PropertiesService.getScriptProperties();
  let spreadsheetId = properties.getProperty('POV_DAILY_SPREADSHEET_ID');
  let ss;

  if (spreadsheetId) {
    try {
      ss = SpreadsheetApp.openById(spreadsheetId);
    } catch (error) {
      ss = null;
    }
  }

  if (!ss) {
    ss = SpreadsheetApp.create('POV Daily Leaderboard');
    properties.setProperty('POV_DAILY_SPREADSHEET_ID', ss.getId());
  }

  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      'date',
      'mode',
      'name',
      'score',
      'line',
      'difficulty',
      'emoji',
      'submitted_at'
    ]);
  }
  return sheet;
}

function addScore(params) {
  const name = String(params.name || '').trim().slice(0, 30);
  const mode = String(params.mode || '').trim();
  const date = String(params.date || todayKey()).trim();
  const score = Number(params.score);

  if (!name) {
    return ContentService.createTextOutput('A name is required.');
  }
  if (!['qb', 'bat', 'inning'].includes(mode)) {
    return ContentService.createTextOutput('Invalid game mode.');
  }
  if (!Number.isFinite(score) || score < 0) {
    return ContentService.createTextOutput('Invalid score.');
  }

  getSheet().appendRow([
    date,
    mode,
    name,
    score,
    String(params.line || '').slice(0, 200),
    String(params.diff || '').slice(0, 30),
    String(params.em || '').slice(0, 100),
    new Date()
  ]);

  return showLeaderboard(mode, date, `${name} posted ${score} points.`);
}

function showLeaderboard(mode, date, message) {
  const sheet = getSheet();
  const timeZone = sheet.getParent().getSpreadsheetTimeZone();
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) {
    return leaderboardHtml(mode, date, [], message);
  }

  const headers = values.shift();
  const index = {};
  headers.forEach((header, i) => {
    index[header] = i;
  });

  const rows = values
    .filter(row => dateKey(row[index.date], timeZone) === date && row[index.mode] === mode)
    .map(row => ({
      name: String(row[index.name] || 'Player'),
      score: Number(row[index.score]) || 0,
      line: String(row[index.line] || '')
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 100);

  return leaderboardHtml(mode, date, rows, message);
}

function dateKey(value, timeZone) {
  if (value instanceof Date && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, timeZone, 'yyyy-MM-dd');
  }
  return String(value || '').trim();
}

function leaderboardHtml(mode, date, rows, message) {
  const title = mode === 'inning' ? 'Step In half-inning' : mode === 'bat' ? 'Step In' : mode === 'qb' ? 'Be the QB' : 'POV Daily';
  const scoreLabel = mode === 'inning' ? 'Runs' : 'Score';
  const status = message ? `<p class="status">${escapeHtml(message)}</p>` : '';
  const tableRows = rows.length
    ? rows.map((row, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${escapeHtml(row.name)}</td>
        <td>${escapeHtml(row.line)}</td>
        <td><b>${row.score}</b></td>
      </tr>`).join('')
    : '<tr><td colspan="4" class="empty">No scores yet today.</td></tr>';

  return HtmlService.createHtmlOutput(`
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>${escapeHtml(title)} leaderboard</title>
        <style>
          body{margin:0;background:#f3f1ea;color:#10140f;font-family:Arial,sans-serif}
          main{max-width:760px;margin:32px auto;padding:0 16px}
          h1{margin:0 0 4px}
          .date{color:#5b6157}
          .status{background:#dff5e6;border:1px solid #a9dcb9;border-radius:8px;padding:10px}
          table{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden}
          th,td{padding:10px;border-bottom:1px solid #ddd;text-align:left}
          th:last-child,td:last-child{text-align:right}
          .empty{text-align:center;color:#5b6157}
        </style>
      </head>
      <body>
        <main>
          <h1>${escapeHtml(title)} leaderboard</h1>
          <p class="date">${escapeHtml(date)}</p>
          ${status}
          <table>
            <thead><tr><th>#</th><th>Player</th><th>Line</th><th>${scoreLabel}</th></tr></thead>
            <tbody>${tableRows}</tbody>
          </table>
        </main>
      </body>
    </html>
  `).setTitle(`${title} leaderboard`);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
