/** Prefix options and how each one is written in the link (?p=...). */
export const PREFIXES = [
  { label: "Mr.", slug: "mr" },
  { label: "Mrs.", slug: "mrs" },
  { label: "Miss", slug: "miss" },
  { label: "Mr. & Mrs.", slug: "mr-mrs" },
  { label: "Family", slug: "family" },
  { label: "Dear", slug: "" }, // greeting style only, never part of the name
] as const;

export type Prefix = (typeof PREFIXES)[number]["label"];

export const cleanName = (name: string) => name.trim().replace(/\s+/g, " ");

export function getDisplayName(prefix: Prefix, guestName: string) {
  const name = cleanName(guestName);
  if (prefix === "Dear") return name;
  if (prefix === "Family") return `${name} and Family`;
  return `${prefix} ${name}`;
}

/** {baseURL}/{guestName}, plus ?p= when there is a prefix to show. */
export function buildGuestLink(baseUrl: string, prefix: Prefix, guestName: string) {
  // Also encode the characters chat apps tend to cut off the end of a link.
  const name = encodeURIComponent(cleanName(guestName)).replace(
    /[!'()*]|\.$/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
  );
  const slug = PREFIXES.find((p) => p.label === prefix)!.slug;
  return `${baseUrl}/${name}${slug ? `?p=${slug}` : ""}`;
}

export type Guest = { prefix: Prefix; name: string };

/** Reads the guest back from a personalized link, or null if there is none. */
export function getGuestFromUrl(pathname: string, search: string): Guest | null {
  let name: string;
  try {
    name = cleanName(decodeURIComponent(pathname.replace(/^\/|\/$/g, "")));
  } catch {
    return null;
  }
  if (!name || name === "index.html") return null;

  // A link typed by hand as /sanjaya should still read "Sanjaya".
  if (name === name.toLowerCase()) {
    name = name.replace(/(^|\s)\S/g, (c) => c.toUpperCase());
  }

  const slug = new URLSearchParams(search).get("p");
  const prefix = PREFIXES.find((p) => p.slug && p.slug === slug)?.label ?? "Dear";
  return { prefix, name };
}

/** Sinhala puts the title after the name, and "you" changes with who is invited. */
export function getSinhalaGuest({ prefix, name }: Guest) {
  switch (prefix) {
    case "Mr.":
      return { displayName: `${name} මහතා`, you: "ඔබට" };
    case "Mrs.":
      return { displayName: `${name} මහත්මිය`, you: "ඔබට" };
    case "Miss":
      return { displayName: `${name} මෙනවිය`, you: "ඔබට" };
    case "Mr. & Mrs.":
      return { displayName: `${name} මහතා සහ මහත්මිය`, you: "ඔබ දෙපළට" };
    case "Family":
      return { displayName: `${name} ඇතුළු පවුලේ`, you: "ඔබ සැමට" };
    default:
      return { displayName: name, you: "ඔබට" };
  }
}
