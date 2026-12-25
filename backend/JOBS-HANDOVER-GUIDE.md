# Sichara — Adding & Updating Jobs Safely (No Admin Panel Needed)

Your website does **not** have an `/admin` login page. Removing the login panel eliminates password leaks, brute-force attacks, and admin dashboard exploits.

Instead, your team updates jobs in **Notion** or **Airtable** (just like editing a spreadsheet), and the Sichara backend pulls only **Open** listings using a **read-only API token** stored safely in `backend/.env`.

---

## Important Security Rule
> **Tip:** Use a separate table strictly for **Jobs**—don't store private Candidate resumes in the same table that your website fetches from.
>
> Candidate resumes submitted through the website are **never** stored in the Jobs table. They are emailed directly and privately to your recruitment team (`OWNER_EMAIL` in `backend/.env`).

---

## Option 1: Using Notion (Recommended for easy team editing)
1. Create a **new, separate Notion Database** named `Sichara Open Jobs`.
2. Add these columns (exact property names):
   - `Title` *(Title)* — e.g. `Senior Full-Stack Engineer`
   - `Status` *(Select)* — `Open` or `Closed` *(only `Open` jobs show on the site)*
   - `JobId` *(Text)* — e.g. `sic-107`
   - `Company` *(Text)* — e.g. `[Client Name — FinTech]` or client name
   - `Type` *(Select)* — `Permanent`, `Temporary`, or `Contract`
   - `Location` *(Text)* — e.g. `Bengaluru, Karnataka`
   - `WorkMode` *(Select)* — `On-site`, `Hybrid`, or `Remote`
   - `Industry` *(Text)* — e.g. `Technology & SaaS`
   - `Experience` *(Text)* — e.g. `3–5 years`
   - `ExperienceBand` *(Select)* — `Entry Level (0–2 yrs)`, `Mid-Senior (3–7 yrs)`, or `Leadership (8+ yrs)`
   - `Compensation` *(Text)* — e.g. `INR 12–16 LPA`
   - `Featured` *(Checkbox)* — checked jobs appear on the Candidates featured list
   - `Summary` *(Text)* — 1–2 line overview
   - `Responsibilities` *(Text)* — one point per line
   - `Requirements` *(Text)* — one point per line
3. In Notion Integrations, create a **Read content** integration (uncheck *Update* and *Insert* capabilities), share **only** the `Sichara Open Jobs` database with it, and paste `NOTION_TOKEN` and `NOTION_DATABASE_ID` into `backend/.env`.

---

## Option 2: Using Airtable
1. Create a **new, separate Table** named `Jobs` (do not put candidate data in this Base).
2. Add the same column names listed above (`Title`, `Status`, `JobId`, `Company`, `Type`, `Location`, `WorkMode`, `Industry`, `Experience`, `ExperienceBand`, `Compensation`, `Featured`, `Summary`, `Responsibilities`, `Requirements`).
3. Create an Airtable Personal Access Token with **only** `data.records:read` scope restricted to that single Base, and set `AIRTABLE_TOKEN`, `AIRTABLE_BASE_ID`, and `AIRTABLE_TABLE_NAME=Jobs` in `backend/.env`.

---

## Option 3: Using Google Sheets (Free & Familiar)
1. Create a **new, separate Google Sheet** named `Sichara Open Jobs` with a tab named `Jobs` (do not store candidate resumes in this sheet).
2. Put these column headers in Row 1: `Title`, `Status`, `JobId`, `Company`, `Type`, `Location`, `WorkMode`, `Industry`, `Experience`, `ExperienceBand`, `Compensation`, `Featured`, `Summary`, `Responsibilities`, `Requirements`.
3. Add a Google Sheets **Dropdown** on the `Status` column with `Open` and `Closed` — only rows marked `Open` appear on the website.
4. Connect it in `backend/.env` using either:
   - **Published CSV (quickest):** `File → Share → Publish to web → Jobs tab → Comma-separated values (.csv)`, then set `GOOGLE_SHEETS_CSV_URL=...`.
   - **Read-Only API Key:** Set `GOOGLE_SHEETS_ID=...`, `GOOGLE_SHEETS_API_KEY=...`, and `GOOGLE_SHEETS_RANGE=Jobs!A:Z`.

---

## How Changes Appear on the Website
- Add a new row with `Status = Open` → appears on `/candidates` and `/jobs` within 60 seconds.
- Change `Status` to `Closed` → disappears automatically from the website without redeploying code.


