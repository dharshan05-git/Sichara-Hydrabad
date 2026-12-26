import { JOB_LISTINGS } from '../src/data/jobs.js';

/**
 * Read-only Jobs Feed Adapter (Google Sheets / Airtable / Notion / Local fallback).
 *
 * Security model:
 * 1. No admin panel or login route exists on the website.
 * 2. The client updates a separate, dedicated "Jobs" sheet/table.
 *    (Never store private Candidate resumes in this same sheet/table.)
 * 3. Only a read-only token/URL scoped strictly to that Jobs sheet/table is stored in backend/.env.
 * 4. Only safe, whitelisted public job fields with Status = "Open" are returned to the browser.
 */

let cachedResult = null;
let cacheExpiresAt = 0;

function cleanSheetText(value, maxLen = 500) {
  return String(value || '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/<[^>]*>/g, '')
    .trim()
    .slice(0, maxLen);
}

function splitLines(value) {
  if (Array.isArray(value)) {
    return value.map((item) => cleanSheetText(item, 300)).filter(Boolean).slice(0, 20);
  }
  return String(value || '')
    .split(/\r?\n|•/)
    .map((line) => cleanSheetText(line.replace(/^[-*]\s*/, ''), 300))
    .filter(Boolean)
    .slice(0, 20);
}

function normalizeJob(raw, fallbackId) {
  const safeId = cleanSheetText(raw.id || fallbackId, 40).replace(/[^a-zA-Z0-9_-]/g, '') || fallbackId;
  return {
    id: safeId,
    title: cleanSheetText(raw.title || '', 140),
    company: cleanSheetText(raw.company || '[Confidential Client]', 120),
    type: cleanSheetText(raw.type || 'Permanent', 40),
    location: cleanSheetText(raw.location || 'India', 100),
    workMode: cleanSheetText(raw.workMode || 'On-site', 40),
    industry: cleanSheetText(raw.industry || 'General', 80),
    experience: cleanSheetText(raw.experience || '1–3 years', 50),
    experienceBand: cleanSheetText(raw.experienceBand || 'Mid-Senior (3–7 yrs)', 60),
    compensation: cleanSheetText(raw.compensation || '[Competitive — As per market]', 80),
    postedLabel: cleanSheetText(raw.postedLabel || 'Open now', 40),
    featured: Boolean(raw.featured),
    summary: cleanSheetText(raw.summary || '', 400),
    responsibilities: splitLines(raw.responsibilities),
    requirements: splitLines(raw.requirements),
  };
}

function getPlainText(prop) {
  if (!prop) return '';
  if (prop.type === 'title') {
    return (prop.title || []).map((t) => t.plain_text).join('');
  }
  if (prop.type === 'rich_text') {
    return (prop.rich_text || []).map((t) => t.plain_text).join('');
  }
  if (prop.type === 'select') {
    return prop.select?.name || '';
  }
  if (prop.type === 'status') {
    return prop.status?.name || '';
  }
  if (prop.type === 'checkbox') {
    return Boolean(prop.checkbox);
  }
  return '';
}

async function fetchFromNotion() {
  const token = process.env.NOTION_TOKEN;
  const databaseId = process.env.NOTION_DATABASE_ID;
  if (!token || !databaseId) return null;

  const response = await fetch(`https://api.notion.com/v1/databases/${databaseId}/query`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Notion-Version': '2022-06-28',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      filter: {
        property: 'Status',
        select: { equals: 'Open' },
      },
      sorts: [{ timestamp: 'created_time', direction: 'descending' }],
    }),
  });

  if (!response.ok) {
    throw new Error(`Notion API returned ${response.status}`);
  }

  const data = await response.json();
  const rows = Array.isArray(data.results) ? data.results : [];

  return rows
    .map((page, index) => {
      const p = page.properties || {};
      return normalizeJob(
        {
          id: getPlainText(p.JobId) || page.id.slice(0, 8),
          title: getPlainText(p.Title) || getPlainText(p.Name),
          company: getPlainText(p.Company),
          type: getPlainText(p.Type),
          location: getPlainText(p.Location),
          workMode: getPlainText(p.WorkMode),
          industry: getPlainText(p.Industry),
          experience: getPlainText(p.Experience),
          experienceBand: getPlainText(p.ExperienceBand),
          compensation: getPlainText(p.Compensation),
          postedLabel: getPlainText(p.PostedLabel) || 'Open now',
          featured: Boolean(getPlainText(p.Featured)),
          summary: getPlainText(p.Summary),
          responsibilities: getPlainText(p.Responsibilities),
          requirements: getPlainText(p.Requirements),
        },
        `notion-${index + 1}`
      );
    })
    .filter((job) => Boolean(job.title));
}

async function fetchFromAirtable() {
  const token = process.env.AIRTABLE_TOKEN;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_TABLE_NAME || 'Jobs';
  if (!token || !baseId) return null;

  const filterFormula = encodeURIComponent("{Status}='Open'");
  const url = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}?filterByFormula=${filterFormula}`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Airtable API returned ${response.status}`);
  }

  const data = await response.json();
  const records = Array.isArray(data.records) ? data.records : [];

  return records
    .map((rec, index) => {
      const f = rec.fields || {};
      return normalizeJob(
        {
          id: f.JobId || rec.id,
          title: f.Title || f.Name,
          company: f.Company,
          type: f.Type,
          location: f.Location,
          workMode: f.WorkMode,
          industry: f.Industry,
          experience: f.Experience,
          experienceBand: f.ExperienceBand,
          compensation: f.Compensation,
          postedLabel: f.PostedLabel || 'Open now',
          featured: Boolean(f.Featured),
          summary: f.Summary,
          responsibilities: f.Responsibilities,
          requirements: f.Requirements,
        },
        `airtable-${index + 1}`
      );
    })
    .filter((job) => Boolean(job.title));
}

function parseBoolean(value) {
  if (typeof value === 'boolean') return value;
  const normalized = String(value || '').trim().toLowerCase();
  return normalized === 'true' || normalized === 'yes' || normalized === '1' || normalized === 'checked';
}

function parseCsv(csvText) {
  const rows = [];
  let currentRow = [];
  let currentCell = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i += 1) {
    const ch = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentCell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentCell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      currentRow.push(currentCell);
      currentCell = '';
    } else if (ch === '\r' && next === '\n') {
      currentRow.push(currentCell);
      rows.push(currentRow);
      currentRow = [];
      currentCell = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      currentRow.push(currentCell);
      rows.push(currentRow);
      currentRow = [];
      currentCell = '';
    } else {
      currentCell += ch;
    }
  }

  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell);
    rows.push(currentRow);
  }

  return rows;
}

function normalizeHeaderKey(header) {
  return String(header || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
}

async function fetchFromGoogleSheets() {
  const csvUrl = process.env.GOOGLE_SHEETS_CSV_URL;
  const sheetId = process.env.GOOGLE_SHEETS_ID;
  const apiKey = process.env.GOOGLE_SHEETS_API_KEY;
  const range = process.env.GOOGLE_SHEETS_RANGE || 'Jobs!A:Z';

  let rows = null;

  if (csvUrl) {
    const separator = csvUrl.includes('?') ? '&' : '?';
    const response = await fetch(`${csvUrl}${separator}_cb=${Date.now()}`, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Google Sheets CSV returned ${response.status}`);
    }
    const csvText = await response.text();
    rows = parseCsv(csvText);
  } else if (sheetId && apiKey) {
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}/values/${encodeURIComponent(range)}?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Google Sheets API returned ${response.status}`);
    }
    const data = await response.json();
    rows = Array.isArray(data.values) ? data.values : [];
  } else {
    return null;
  }

  if (!rows || rows.length < 2) return [];

  const headers = rows[0].map(normalizeHeaderKey);
  const dataRows = rows.slice(1);

  return dataRows
    .map((cells, index) => {
      const record = {};
      headers.forEach((key, colIdx) => {
        if (key) {
          record[key] = cells[colIdx] ?? '';
        }
      });

      // Only publish rows where Status is explicitly "Open" (case-insensitive)
      const status = String(record.status || '').trim().toLowerCase();
      if (status !== 'open') return null;

      return normalizeJob(
        {
          id: record.jobid || record.id,
          title: record.title || record.name,
          company: record.company,
          type: record.type,
          location: record.location,
          workMode: record.workmode,
          industry: record.industry,
          experience: record.experience,
          experienceBand: record.experienceband,
          compensation: record.compensation,
          postedLabel: record.postedlabel || 'Open now',
          featured: parseBoolean(record.featured),
          summary: record.summary,
          responsibilities: record.responsibilities,
          requirements: record.requirements,
        },
        `sheet-${index + 1}`
      );
    })
    .filter((job) => Boolean(job && job.title));
}

export async function getPublishedJobs() {
  const ttlMs = Number(process.env.JOBS_CACHE_TTL_MS) || 60000;
  const now = Date.now();

  if (cachedResult && now < cacheExpiresAt) {
    return cachedResult;
  }

  const provider = (process.env.JOBS_PROVIDER || 'auto').toLowerCase();
  let source = 'local';
  let jobs = null;

  try {
    const isGoogleSheetsConfigured = Boolean(
      process.env.GOOGLE_SHEETS_CSV_URL || (process.env.GOOGLE_SHEETS_ID && process.env.GOOGLE_SHEETS_API_KEY)
    );

    if (
      provider === 'google-sheets' ||
      provider === 'googlesheets' ||
      provider === 'sheets' ||
      (provider === 'auto' && isGoogleSheetsConfigured)
    ) {
      jobs = await fetchFromGoogleSheets();
      if (jobs) source = 'google-sheets';
    } else if (provider === 'notion' || (provider === 'auto' && process.env.NOTION_TOKEN && process.env.NOTION_DATABASE_ID)) {
      jobs = await fetchFromNotion();
      if (jobs) source = 'notion';
    } else if (
      provider === 'airtable' ||
      (provider === 'auto' && process.env.AIRTABLE_TOKEN && process.env.AIRTABLE_BASE_ID)
    ) {
      jobs = await fetchFromAirtable();
      if (jobs) source = 'airtable';
    }
  } catch (err) {
    console.warn(`External jobs feed (${provider}) failed, falling back to local listings:`, err.message);
  }



  if (!Array.isArray(jobs)) {
    jobs = JOB_LISTINGS;
    source = 'local';
  }

  cachedResult = { jobs, source, cachedAt: new Date(now).toISOString() };
  cacheExpiresAt = now + ttlMs;
  return cachedResult;
}
