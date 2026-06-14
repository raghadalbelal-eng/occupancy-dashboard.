# 🏢 Occupancy Analytics Dashboard

A real-time interactive dashboard for tracking property occupancy across multiple locations. Built for short-stay and long-stay rental operations.

![Dashboard Preview](docs/preview.png)

## ✨ Features

- **6 KPI cards** — Long/short nights sold, net movement, average stay length
- **Net movement formula strip** — Visual breakdown of arrivals − departures = net
- **3 interactive charts** — Daily arrivals, cumulative net movement, monthly equivalent
- **5 tabs** — Overview, Weekly Trend, Locations, Insights, Recommendations
- **Live filters** — Date range, location, stay type
- **Auto-refresh** — Pulls fresh data from Google Sheets every 5 minutes
- **Responsive** — Works on desktop, tablet, and mobile

## 📁 Project Structure

```
occupancy-dashboard/
├── apps-script/          # Google Apps Script (live web app)
│   ├── Code.gs           # Server-side: reads data from Google Sheets
│   └── Index.html        # Client-side: full dashboard UI
├── standalone/           # Standalone version (no server needed)
│   └── index.html        # Self-contained dashboard with embedded data
├── data/
│   ├── occupancy_data_template.csv   # CSV template for Google Sheets
│   └── بيانات_الفروع.xlsx            # Excel workbook with all data
└── docs/
    └── Setup_Guide.md    # Step-by-step setup instructions
```

## 🚀 Quick Start

### Option A: Live Dashboard (Recommended)

Share a permanent link with your team. Data updates automatically from Google Sheets.

1. **Create Google Sheet** — Import `data/occupancy_data_template.csv`
2. **Add Apps Script** — Extensions → Apps Script → paste `Code.gs` + `Index.html`
3. **Deploy** — Deploy → New deployment → Web app → Anyone
4. **Share the URL** with your manager ✅

> 📖 See [docs/Setup_Guide.md](docs/Setup_Guide.md) for detailed instructions.

### Option B: Standalone Dashboard

Open `standalone/index.html` directly in a browser. Data is embedded in the file — edit the `DATA` array to update.

## 📊 Data Format

Add 4 rows per day to Google Sheets (one per branch):

| date | branch | long_arrivals | short_arrivals | short_nights | long_departures | short_departures |
|------|--------|:---:|:---:|:---:|:---:|:---:|
| 2026-06-11 | Marina | 3 | 5 | 45 | 2 | 0 |
| 2026-06-11 | Al Quoz | 1 | 3 | 47 | 1 | 0 |
| 2026-06-11 | Al Qusais (Bin Dhaher) | 0 | 2 | 60 | 0 | 0 |
| 2026-06-11 | Aster | 1 | 0 | 0 | 0 | 0 |

### Column Reference

| Column | Description |
|--------|------------|
| `date` | Date in `YYYY-MM-DD` format |
| `branch` | Location name (Marina, Al Quoz, Al Qusais (Bin Dhaher), Aster) |
| `long_arrivals` | Number of new long-stay check-ins |
| `short_arrivals` | Number of new short-stay check-ins |
| `short_nights` | Total nights sold from short-stay bookings that day |
| `long_departures` | Number of long-stay check-outs |
| `short_departures` | Number of short-stay check-outs (enter on any one branch row per day) |

## 🔧 Key Metrics Explained

| Metric | Formula |
|--------|---------|
| **Long nights sold** | Long arrivals × 60 days per guest |
| **Short nights sold** | Sum of actual booking durations |
| **Net long movement** | Long arrivals − Long departures |
| **Short equivalent arrivals** | Short nights sold ÷ 30 |
| **Net short movement** | Short equivalent arrivals − Short departures |
| **Total net movement** | Net long + Net short |

## 🛠 Tech Stack

- **Frontend** — Vanilla HTML/CSS/JS, Chart.js 4.4
- **Backend** — Google Apps Script (reads from Sheets, serves web app)
- **Design** — Inter + DM Mono fonts, custom color system
- **Data** — Google Sheets as the single source of truth

## 📄 License

MIT
