import React, { useEffect, useState } from "react";
import { buildGuestLink, cleanName, getDisplayName, PREFIXES, type Prefix } from "./guest";
import { details } from "./wedding";

const wedding = details.en;

function buildMessage(displayName: string, link: string) {
  return `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${wedding.groomName} & ${wedding.brideName}`;
}

const labelClass = "text-xs font-bold text-stone-600 uppercase tracking-widest";
const fieldClass =
  "w-full p-3 border border-theme-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-theme-500";

export default function Admin() {
  const [prefix, setPrefix] = useState<Prefix>("Mr.");
  const [guestName, setGuestName] = useState("");
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [toast, setToast] = useState<{ text: string } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const displayName = getDisplayName(prefix, guestName);
  const message = link ? buildMessage(displayName, link) : "";

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cleanName(guestName)) {
      setError("Please enter a guest name.");
      return;
    }
    setLink(buildGuestLink(window.location.origin, prefix, guestName));
  };

  const copy = async (text: string, success: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast({ text: success });
    } catch {
      setToast({ text: "Could not copy. Please select the text and copy it." });
    }
  };

  return (
    <div className="h-[100dvh] w-full bg-theme-50 flex flex-col p-4 md:p-8 font-montserrat overflow-y-auto">
      <main className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-theme-200 w-full max-w-2xl m-auto shrink-0">
        <h1 className="text-2xl md:text-3xl font-cinzel text-theme-900 text-center font-bold">Invitation Links</h1>
        <p className="mt-1 mb-8 text-center font-playball text-xl text-gold-600">
          {wedding.brideName} & {wedding.groomName}
        </p>

        <form className="space-y-6" onSubmit={handleGenerate} noValidate>
          <div className="space-y-2">
            <label htmlFor="prefix" className={labelClass}>Select Prefix</label>
            <select
              id="prefix"
              value={prefix}
              onChange={(e) => {
                setPrefix(e.target.value as Prefix);
                setLink(""); // the old link no longer matches
              }}
              className={fieldClass}
            >
              {PREFIXES.map((p) => (
                <option key={p.label} value={p.label}>{p.label}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="guestName" className={labelClass}>Guest Name</label>
            <input
              id="guestName"
              type="text"
              autoComplete="off"
              value={guestName}
              onChange={(e) => {
                setGuestName(e.target.value);
                setLink("");
                setError("");
              }}
              placeholder="e.g. Sanjaya"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "guestNameError" : undefined}
              className={fieldClass}
            />
            {error && <p id="guestNameError" role="alert" className="text-sm text-red-700">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-theme-800 text-white p-4 rounded-full font-bold uppercase tracking-widest hover:bg-theme-900 transition-colors shadow-md"
          >
            Generate Link
          </button>
        </form>

        {link && (
          <div className="mt-8 pt-8 border-t border-theme-200 space-y-6">
            <div className="space-y-2">
              <h2 className={labelClass}>Generated Link</h2>
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 bg-theme-50 border border-theme-200 rounded-lg break-all text-sm font-mono text-theme-800 hover:underline"
              >
                {link}
              </a>
            </div>
            <div className="space-y-2">
              <h2 className={labelClass}>Message Preview</h2>
              <div className="p-4 bg-stone-50 rounded-lg text-sm leading-relaxed text-stone-700 whitespace-pre-wrap break-words border border-stone-200">
                {message}
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={!link}
            onClick={() => copy(link, "Link copied!")}
            className="p-3 rounded-full border border-theme-700 text-theme-800 font-bold text-sm hover:bg-theme-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Copy Link Only
          </button>
          <button
            type="button"
            disabled={!link}
            onClick={() => copy(message, "Message copied!")}
            className="p-3 rounded-full border border-theme-700 bg-theme-700 text-white font-bold text-sm hover:bg-theme-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Copy Full Message
          </button>
        </div>
      </main>

      <div role="status" className="fixed bottom-6 inset-x-4 flex justify-center pointer-events-none">
        {toast && (
          <span className="bg-theme-900 text-white text-sm font-semibold px-6 py-3 rounded-full shadow-xl">{toast.text}</span>
        )}
      </div>
    </div>
  );
}
