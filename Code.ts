// @ts-nocheck
/**
 * Dilki & Kushan - RSVP and Wishes backend (Google Apps Script)
 *
 * Creates two sheets with headers, "RSVP" and "Wishes", and adds a row to the
 * right one for every form submission. Run setup() once, then deploy as a Web
 * App (Execute as: Me, Who has access: Anyone).
 */

const SPREADSHEET_ID = "1uNsLSG11q9mEwoVc2QzWwv-NSx2FApw6PzL9zkU89vw";
const TIME_ZONE = "Asia/Colombo";

const FORMS = {
  rsvp: {
    sheetName: "RSVP",
    headers: ["Timestamp", "Name", "Attendance", "Guests"],
    widths: [170, 240, 140, 90],
    required: ["Name", "Attendance"],
  },
  wish: {
    sheetName: "Wishes",
    headers: ["Timestamp", "Name", "Message"],
    widths: [170, 240, 520],
    required: ["Name", "Message"],
  },
};

/** Run this once from the editor: grants permission and creates both sheets. */
function setup() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  Object.keys(FORMS).forEach(function (key) {
    getOrCreateSheet(spreadsheet, FORMS[key]);
  });
}

/** Opening the Web App URL in a browser shows this. It never returns guest data. */
function doGet() {
  return json({ result: "success", message: "RSVP and Wishes service is running." });
}

function doPost(e) {
  const params = (e && e.parameter) || {};
  const form = Object.prototype.hasOwnProperty.call(FORMS, params.formName)
    ? FORMS[params.formName]
    : null;

  if (!form) {
    return json({ result: "error", error: "Invalid formName" });
  }

  const missing = form.required.filter(function (header) {
    return !String(params[header] || "").trim();
  });
  if (missing.length) {
    return json({ result: "error", error: "Missing: " + missing.join(", ") });
  }

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000); // one submission at a time, so no rows are lost

    const sheet = getOrCreateSheet(SpreadsheetApp.openById(SPREADSHEET_ID), form);
    const row = form.headers.map(function (header) {
      return header === "Timestamp"
        ? Utilities.formatDate(new Date(), TIME_ZONE, "yyyy-MM-dd HH:mm:ss")
        : safeText(params[header]);
    });
    sheet.appendRow(row);
    SpreadsheetApp.flush();

    return json({ result: "success" });
  } catch (error) {
    console.error(error);
    return json({ result: "error", error: "Could not save. Please try again." });
  } finally {
    lock.releaseLock();
  }
}

/** Returns the form's sheet, creating it and its header row when missing. */
function getOrCreateSheet(spreadsheet, form) {
  const sheet =
    spreadsheet.getSheetByName(form.sheetName) || spreadsheet.insertSheet(form.sheetName);

  if (!sheet.getRange(1, 1).getValue()) {
    const header = sheet.getRange(1, 1, 1, form.headers.length);
    header
      .setValues([form.headers])
      .setFontWeight("bold")
      .setFontColor("#ffffff")
      .setBackground("#1d4430");
    sheet.setFrozenRows(1);
    form.widths.forEach(function (width, i) {
      sheet.setColumnWidth(i + 1, width);
    });
  }
  return sheet;
}

/** Trims long input and stops text such as "=..." from running as a formula. */
function safeText(value) {
  const text = String(value || "").trim().slice(0, 2000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}
