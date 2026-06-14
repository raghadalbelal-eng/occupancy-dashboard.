# Live Dashboard Setup Guide

## What You'll Get
A permanent link you share with the manager. You update data in Google Sheets → the dashboard updates automatically within 5 minutes. No coding needed.

---

## Step 1: Create the Google Sheet

1. Go to [sheets.google.com](https://sheets.google.com) → create a new spreadsheet
2. Rename the first tab to **Data** (right-click the tab at the bottom → Rename)
3. In row 1, type these exact headers (one per column, A through G):

| A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|
| date | branch | long_arrivals | short_arrivals | short_nights | long_departures | short_departures |

4. Upload the provided **occupancy_data_template.csv** to pre-fill existing data:
   - File → Import → Upload → select the CSV → choose "Append to current sheet"
   - Then delete the duplicate header row

**Daily update:** add 4 new rows each day (one per branch). Example for June 11:

| date | branch | long_arrivals | short_arrivals | short_nights | long_departures | short_departures |
|------|--------|--------------|---------------|-------------|----------------|-----------------|
| 2026-06-11 | Marina | 2 | 3 | 45 | 1 | 2 |
| 2026-06-11 | Al Quoz | 1 | 0 | 0 | 0 | 0 |
| 2026-06-11 | Al Qusais (Bin Dhaher) | 0 | 1 | 7 | 0 | 0 |
| 2026-06-11 | Aster | 0 | 0 | 0 | 0 | 0 |

> **Tip:** Put `short_departures` on the Marina row (or any one row) for that day. The dashboard sums them per day automatically.

---

## Step 2: Add the Dashboard Code

1. In the same spreadsheet: **Extensions → Apps Script**
2. A new tab opens with a file called `Code.gs` — delete everything in it
3. Open the provided **Code.gs** file → copy all its content → paste into the editor
4. Click the **+** next to Files → **HTML** → name it **Index** (not Index.html, just Index)
5. Delete everything in the new file
6. Open the provided **Index.html** file → copy all its content → paste into the editor
7. Click **Save** (💾 icon or Ctrl+S)

---

## Step 3: Deploy & Share

1. Click **Deploy → New deployment**
2. Click the gear ⚙️ next to "Select type" → choose **Web app**
3. Settings:
   - Description: `Occupancy Dashboard`
   - Execute as: **Me**
   - Who has access: **Anyone** (or "Anyone with the link" for your organization)
4. Click **Deploy**
5. If asked, click **Authorize access** → choose your account → Allow
6. Copy the **Web app URL** — this is the permanent link
7. Send it to the manager ✅

---

## How It Works After Setup

| Who | Does What |
|-----|----------|
| **Employee** | Adds 4 rows in Google Sheets each day |
| **Manager** | Opens the link → sees updated dashboard |
| **Dashboard** | Auto-refreshes every 5 minutes while open |
| | Green dot = live · shows last update time |
| | ⟳ button = manual refresh anytime |

---

## Updating the Deployment

If you edit the code later (Code.gs or Index.html):
1. **Deploy → Manage deployments**
2. Click the ✏️ pencil icon
3. Change Version to **New version**
4. Click **Deploy**

The same URL keeps working — no need to re-share.

---

## Files Provided

| File | What It Is |
|------|-----------|
| `Code.gs` | Server code — reads data from the sheet |
| `Index.html` | The dashboard — paste into Apps Script as HTML file |
| `occupancy_data_template.csv` | Your existing data ready to import |
