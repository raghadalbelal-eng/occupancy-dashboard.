/*  ======================================================
    Code.gs — paste this into Google Apps Script editor
    ======================================================
    SETUP:
    1. Create a Google Sheet with a tab named "Data"
    2. Row 1 headers (exactly):
       date | branch | long_arrivals | short_arrivals | short_nights | long_departures | short_departures
    3. Fill data rows below (date format: 2026-05-25)
    4. Extensions → Apps Script → paste this file as Code.gs
    5. Create a new HTML file: File → New → HTML file → name it "Index"
       → paste the Index.html content there
    6. Deploy → New deployment → Web app
       → Execute as: Me
       → Who has access: Anyone (or Anyone with link)
       → Deploy → copy the URL → send it to the manager
    ====================================================== */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Occupancy Dashboard')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getData() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Data');
  if (!sheet) return JSON.stringify({ rows: [], sdep: {} });

  var data = sheet.getDataRange().getValues();
  var headers = data[0].map(function(h) { return h.toString().toLowerCase().trim(); });

  var iD  = headers.indexOf('date');
  var iB  = headers.indexOf('branch');
  var iLA = headers.indexOf('long_arrivals');
  var iSA = headers.indexOf('short_arrivals');
  var iSN = headers.indexOf('short_nights');
  var iLD = headers.indexOf('long_departures');
  var iSD = headers.indexOf('short_departures');

  var rows = [];
  var sdep = {};

  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (!r[iD] || !r[iB]) continue;

    // handle date: could be Date object or string
    var dateVal = r[iD];
    var d;
    if (dateVal instanceof Date) {
      d = Utilities.formatDate(dateVal, ss.getSpreadsheetTimeZone(), 'yyyy-MM-dd');
    } else {
      d = dateVal.toString().trim();
    }

    var b  = r[iB].toString().trim();
    var la = Number(r[iLA]) || 0;
    var sa = Number(r[iSA]) || 0;
    var sn = Number(r[iSN]) || 0;
    var ld = Number(r[iLD]) || 0;
    var sd = Number(r[iSD]) || 0;

    rows.push({ d: d, b: b, la: la, sa: sa, sn: sn, ld: ld });
    sdep[d] = (sdep[d] || 0) + sd;
  }

  return JSON.stringify({ rows: rows, sdep: sdep });
}
