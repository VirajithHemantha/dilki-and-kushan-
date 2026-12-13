/** Every piece of text on the invitation, in both languages. Names, dates and venue are in wedding.ts. */
export type Lang = "en" | "si";

const en = {
  openInvitation: "Open Invitation",
  tapToReveal: "Tap to Reveal",
  close: "Close",
  pleaseJoinUs: "Please join us",
  begin: "Begin",

  weddingCelebration: "Wedding Celebration",
  inviteBefore: "We cordially invite",
  inviteAfter: "to celebrate our special day with us.",
  genericInviteBefore: "You are cordially invited to",
  genericInviteAfter: "celebrate the union of",

  daughterOf: "Beloved daughter of",
  sonOf: "Beloved son of",
  theDate: "The Date",
  theTime: "The Time",
  auspicious: "Auspicious Ceremony",
  poruwa: "Poruwa Ceremony",
  onwards: "Onwards",

  forever: "Forever",
  waitForThe: "Wait for the",
  magic: "magic",
  countingDown: "Counting Down",
  days: "Days",
  hours: "Hours",
  minutes: "Minutes",
  seconds: "Seconds",

  theVenue: "The Venue",
  venueNote: "We look forward to welcoming you and celebrating our special day together.",
  getDirections: "Get Directions",

  willYouJoin: "Will You Join Us?",
  rsvpTitle: "RSVP",
  rsvpNote: "We would be absolutely thrilled to celebrate with you. Kindly let us know if you can join us.",
  fullName: "Full Name",
  yourName: "Your Name",
  guests: "Guests",
  guestOptions: ["1 Guest (Just Me)", "2 Guests", "3 Guests", "4 Guests"],
  decline: "Regretfully Decline",
  sendRsvp: "Send RSVP",
  sending: "Sending...",
  thankYouShort: "Thank You!",
  rsvpSuccess: "Your RSVP has been received.",
  rsvpError: "Sorry, your RSVP could not be sent. Please try again or call us.",

  shareYourLove: "Share Your Love",
  wishesTitle: "Send Your Wishes",
  wishesNote: "Leave a message for Dilki and Kushan. Your words go privately to the couple.",
  yourWish: "Your Wish",
  wishPlaceholder: "Your wishes for the couple...",
  sendWishes: "Send Wishes",
  wishSuccess: "Thank you! Your wishes have been sent.",
  wishError: "Sorry, your wishes could not be sent. Please try again.",

  thankYou: "Thank You",
  withLove: "With Love",
  rights: "All rights reserved.",
  designBy: "Design by",
};

const si: typeof en = {
  openInvitation: "ඇරයුම විවෘත කරන්න",
  tapToReveal: "මෙතැන ස්පර්ශ කරන්න",
  close: "වසන්න",
  pleaseJoinUs: "සුහද ඇරයුමයි",
  begin: "අරඹමු",

  weddingCelebration: "විවාහ මංගල්‍යය",
  inviteBefore: "සොඳුරු දිනයෙහි අප හා සෙනෙහෙසින් රැඳෙන්නට",
  inviteAfter: "කෙරෙන ගෞරවණීය ආරාධනයයි.",
  genericInviteBefore: "සොඳුරු දිනයෙහි අප හා සෙනෙහෙසින් රැඳෙන්නට",
  genericInviteAfter: "ඔබට කෙරෙන ගෞරවණීය ආරාධනයයි.",

  daughterOf: "ආදරණීය දියණිය",
  sonOf: "ආදරණීය පුත්",
  theDate: "දිනය",
  theTime: "වේලාව",
  auspicious: "සුබ මොහොත",
  poruwa: "පෝරුවේ චාරිත්‍ර",
  onwards: "",

  forever: "සදහටම",
  waitForThe: "ඒ සොඳුරු",
  magic: "මොහොත තෙක්",
  countingDown: "තවත් ඉතිරිව ඇත්තේ",
  days: "දින",
  hours: "පැය",
  minutes: "මිනිත්තු",
  seconds: "තත්පර",

  theVenue: "උත්සව ශාලාව",
  venueNote: "අපගේ සොඳුරු දිනය ඔබ සමඟ සැමරීමට අපි සතුටින් බලා සිටිමු.",
  getDirections: "මාර්ගය බලන්න",

  willYouJoin: "ඔබත් එක්වනවාද?",
  rsvpTitle: "පැමිණීම දන්වන්න",
  rsvpNote: "ඔබේ පැමිණීම අපට මහත් සතුටකි. ඔබට සහභාගී විය හැකි දැයි කරුණාකර අපට දන්වන්න.",
  fullName: "සම්පූර්ණ නම",
  yourName: "ඔබේ නම",
  guests: "පැමිණෙන සංඛ්‍යාව",
  guestOptions: ["1 යි (මම පමණි)", "2 දෙනෙක්", "3 දෙනෙක්", "4 දෙනෙක්"],
  decline: "සහභාගී විය නොහැක",
  sendRsvp: "පිළිතුර යවන්න",
  sending: "යවමින්...",
  thankYouShort: "ස්තූතියි!",
  rsvpSuccess: "ඔබේ පිළිතුර අපට ලැබුණා.",
  rsvpError: "සමාවන්න, පිළිතුර යැවීමට නොහැකි විය. නැවත උත්සාහ කරන්න, නැතහොත් අපට අමතන්න.",

  shareYourLove: "ඔබේ ආදරය",
  wishesTitle: "සුබ පැතුම් එවන්න",
  wishesNote: "දිල්කි සහ කුෂාන් වෙනුවෙන් ඔබේ සුබ පැතුම් තබන්න. ඒවා ලැබෙන්නේ ඔවුන් දෙදෙනාට පමණි.",
  yourWish: "ඔබේ සුබ පැතුම",
  wishPlaceholder: "ඔබේ සුබ පැතුම මෙහි ලියන්න...",
  sendWishes: "සුබ පැතුම් යවන්න",
  wishSuccess: "ස්තූතියි! ඔබේ සුබ පැතුම් අපට ලැබුණා.",
  wishError: "සමාවන්න, සුබ පැතුම් යැවීමට නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න.",

  thankYou: "ස්තූතියි",
  withLove: "ආදරයෙන්",
  rights: "සියලුම හිමිකම් ඇවිරිණි.",
  designBy: "නිර්මාණය",
};

export const text: Record<Lang, typeof en> = { en, si };

const STORAGE_KEY = "invitation-language";

export function loadLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === "si" ? "si" : "en";
  } catch {
    return "en";
  }
}

export function saveLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Private browsing: the choice simply isn't remembered.
  }
}
