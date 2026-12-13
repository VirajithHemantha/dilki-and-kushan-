import type { Lang } from "./i18n";

/** Single source of truth for this wedding. Used by the invitation and /admin. */
export const wedding = {
  startsAt: "2027-01-28T09:00:00+05:30",
  date: "2027.01.28",
  mapQuery: "Nethmi Hotel and Banquet, Divulapitiya, Sri Lanka",
  bridePhone: "0721732422",
  groomPhone: "0758963919",
};

const en = {
  brideName: "Dilki",
  groomName: "Kushan",
  initials: "D & K",
  brideParents: ["Mr. Sisira Danansooriya", "& Mrs. Somawathi Wijesekara"],
  groomParents: ["Mr. Prasanna Subasinghe", "& Mrs. Geetha Samanmali"],
  day: "Thursday",
  startTime: "09:00 AM",
  untilTime: "To 04:30 PM",
  poruwaTime: "09:30 AM",
  hall: "Crystal Crown Palace",
  address: ["Hall No. 02", "Nethmi Hotel & Banquet,", "Divulapitiya, Sri Lanka."],
};

const si: typeof en = {
  brideName: "දිල්කි",
  groomName: "කුෂාන්",
  initials: "දි & කු",
  brideParents: ["සිසිර දනන්සූරිය මහතාගේ සහ", "සෝමාවතී විජේසේකර මහත්මියගේ"],
  groomParents: ["ප්‍රසන්න සුබසිංහ මහතාගේ සහ", "ගීතා සමන්මලී මහත්මියගේ"],
  day: "බ්‍රහස්පතින්දා",
  startTime: "පෙ.ව. 09.00",
  untilTime: "සිට ප.ව. 04.30 දක්වා",
  poruwaTime: "පෙ.ව. 09.30ට",
  hall: "ක්‍රිස්ටල් ක්‍රවුන් පැලස්",
  address: ["ශාලා අංක 02", "නෙත්මි හොටෙල් ඇන්ඩ් බැන්කට්,", "දිවුලපිටිය, ශ්‍රී ලංකාව."],
};

export const details: Record<Lang, typeof en> = { en, si };

/**
 * Google Apps Script Web App URL (ends in /exec).
 * Deploy Code.ts from the wedding's Google Sheet, then paste the URL here.
 */
export const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx0PLNOqvzBbdS82JvoS8tr4p1YelqSBfZLEh2uizgdaJjW6MrEqVKfkjyUD-8F_n-a/exec";
