import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, MapPin, Calendar, Clock, Phone } from "lucide-react";
import LanguageToggle from "./LanguageToggle";
import { getDisplayName, getGuestFromUrl, getSinhalaGuest } from "./guest";
import { loadLang, saveLang, text, type Lang } from "./i18n";
import { details, SCRIPT_URL, wedding } from "./wedding";

const mapQuery = encodeURIComponent(wedding.mapQuery);

/**
 * Premium White & Green Wedding Invitation Theme
 * Couple, date and venue details live in wedding.ts
 * Background: White
 * Accents: Green
 */

const backgroundMusic = "/fani_ellie-goulding-love-me-like-you-do-mp3.mp3";


const flowerCornerImage = "/silver_orchid_corner.png";
const flowerArchImage = "/silver_orchid_arch.png";
const brideGroomImage = "/images/10.png";

type InviteImageProps = React.ComponentProps<"img"> & {
  eager?: boolean;
};

function InviteImage({ eager = false, loading, decoding, ...props }: InviteImageProps) {
  return (
    <img
      loading={loading ?? (eager ? "eager" : "lazy")}
      decoding={decoding ?? "async"}
      {...props}
    />
  );
}

function MandalaFrame({ minimal = false }: { minimal?: boolean }) {
  return (
    <div className="mandala-frame pointer-events-none fixed inset-0 z-[12] overflow-hidden" aria-hidden="true">
    </div>
  );
}

function FloatingPetals({ disabled = false, vibrant = false }: { disabled?: boolean; vibrant?: boolean }) {
  const [isLowPowerMode, setIsLowPowerMode] = useState(false);
  const [petals, setPetals] = useState<Array<{
    id: number;
    x: number;
    size: number;
    rotation: number;
    duration: number;
    delay: number;
    color: string;
    drift: number;
  }>>([]);

  useEffect(() => {
    if (disabled) {
      setPetals([]);
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    setIsLowPowerMode(reduceMotion || isMobile);

    if (reduceMotion) {
      setPetals([]);
      return;
    }

    const silverColors = ["#FFFFFF", "#F1F7F3", "#DCEBE1", "#ECDBA6"];
    const vibrantColors = ["#FFFFFF", "#F1F7F3", "#B9D7C4", "#8DBDA0", "#DFC276", "#ECDBA6"];
    const colors = vibrant ? vibrantColors : silverColors;

    const petalCount = isMobile ? (vibrant ? 15 : 10) : (vibrant ? 25 : 18);
    const newPetals = Array.from({ length: petalCount }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 7 + 7,
      rotation: Math.random() * 360,
      duration: Math.random() * 11 + 16,
      delay: Math.random() * 20,
      color: colors[Math.floor(Math.random() * colors.length)],
      drift: Math.random() * 24 - 12,
    }));

    setPetals(newPetals);
  }, [disabled, vibrant]);

  if (disabled) {
    return null;
  }

  return (
    <div className={`pointer-events-none fixed inset-0 overflow-hidden z-40 ${isLowPowerMode ? "opacity-70" : ""}`}>
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute drop-shadow-[0_2px_6px_rgba(29,68,48,0.25)]"
          style={{ color: petal.color }}
          initial={{
            x: `${petal.x}vw`,
            y: "-10vh",
            rotate: petal.rotation,
            opacity: 0,
          }}
          animate={{
            y: "110vh",
            x: `${petal.x + petal.drift}vw`,
            rotate: petal.rotation + (isLowPowerMode ? 360 : 720),
            opacity: [0, 0.9, 0.8, 0],
          }}
          transition={{
            duration: isLowPowerMode ? petal.duration * 1.2 : petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: "linear",
          }}
        >
          <svg
            width={petal.size}
            height={petal.size}
            viewBox="0 0 24 24"
            fill="currentColor"
            className="drop-shadow-sm"
          >
            <path d="M12,2C12,2 10,6 10,10C10,14 12,22 12,22C12,22 14,14 14,10C14,6 12,2 12,2Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

function CountdownTimer({ lang }: { lang: Lang }) {
  const t = text[lang];
  const targetDate = new Date(wedding.startsAt).getTime();
  const [timeLeft, setTimeLeft] = useState(targetDate - Date.now());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(targetDate - Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  const stats = [
    { label: t.days, value: days },
    { label: t.hours, value: hours },
    { label: t.minutes, value: minutes },
    { label: t.seconds, value: seconds },
  ];

  return (
    <div className="flex flex-wrap gap-2 sm:gap-4 md:gap-8 justify-center w-full max-w-4xl mx-auto mt-8 md:mt-16 z-20 px-2">
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15, type: "spring", stiffness: 80 }}
          className="relative group"
        >
          {/* Ornamental Frame container */}
          <div className="relative w-[4.5rem] h-[6.5rem] sm:w-20 sm:h-28 md:w-32 md:h-44 bg-white rounded-t-full shadow-[0_15px_35px_-10px_rgba(0,0,0,0.08)] border border-theme-100/60 flex flex-col items-center justify-center overflow-hidden transition-transform duration-700 group-hover:-translate-y-3">
            <div className="absolute top-0 right-0 opacity-[0.03] paper-grain w-full h-full pointer-events-none" />
            <div className="absolute inset-1.5 sm:inset-2 md:inset-3 border-[0.5px] border-gold-300/60 rounded-t-full pointer-events-none" />

            {/* The Number */}
            <span className="text-[25px] sm:text-3xl md:text-5xl font-playball text-theme-800 leading-none relative z-10 drop-shadow-sm mt-3 sm:mt-4 md:mt-6 transition-transform duration-500 group-hover:scale-110">
              {Math.max(0, stat.value).toString().padStart(2, '0')}
            </span>

            {/* The Label */}
            <div className="w-full flex justify-center mt-2 sm:mt-3 md:mt-6 mb-1 sm:mb-2 relative z-10">
              <span className="text-[5px] sm:text-[6px] md:text-[8px] uppercase tracking-[0.2em] sm:tracking-[0.3em] md:tracking-[0.4em] text-stone-500 font-bold px-2 sm:px-3 py-1 sm:py-1.5 bg-stone-50 rounded-full border border-theme-100/50 shadow-sm whitespace-nowrap">
                {stat.label}
              </span>
            </div>

            {/* Bottom decoration */}
            <div className="absolute bottom-2 sm:bottom-3 md:bottom-4 left-1/2 -translate-x-1/2 w-[3px] h-[3px] sm:w-1 sm:h-1 md:w-1.5 md:h-1.5 rotate-45 bg-gold-400" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

type FormName = "rsvp" | "wish";
type SubmitStatus = "idle" | "sending" | "success" | "error";

export default function WeddingInvitation() {
  const [isOpened, setIsOpened] = useState(false);
  const [isLowPerformanceMode, setIsLowPerformanceMode] = useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  // Guest from a personalized link, e.g. /Sanjaya?p=mr -> "Mr. Sanjaya"
  const [guest] = useState(() => getGuestFromUrl(window.location.pathname, window.location.search));
  const guestDisplayName = guest ? getDisplayName(guest.prefix, guest.name) : "";
  const sinhalaGuest = guest && getSinhalaGuest(guest);

  // Language
  const [lang, setLang] = useState<Lang>(loadLang);
  const t = text[lang];
  const { brideName, groomName, initials, ...info } = details[lang];
  const coupleNames = `${brideName} & ${groomName}`;

  useEffect(() => {
    document.documentElement.lang = lang;
    saveLang(lang);
  }, [lang]);

  // Form State
  const [rsvpData, setRsvpData] = useState({ name: guestDisplayName, guests: "1" });
  const [wishData, setWishData] = useState({ name: guestDisplayName, message: "" });
  const [status, setStatus] = useState<Record<FormName, SubmitStatus>>({ rsvp: "idle", wish: "idle" });

  const submitForm = async (formName: FormName, fields: Record<string, string>) => {
    setStatus((prev) => ({ ...prev, [formName]: "sending" }));
    try {
      if (!SCRIPT_URL) throw new Error("SCRIPT_URL is not set in src/wedding.ts");

      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        body: new URLSearchParams({ formName, ...fields }),
      });
      const data = await response.json();
      if (data.result !== "success") throw new Error(data.error);

      setStatus((prev) => ({ ...prev, [formName]: "success" }));
      return true;
    } catch (error) {
      console.error("Submission error:", error);
      setStatus((prev) => ({ ...prev, [formName]: "error" }));
      return false;
    }
  };

  const submitRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    const declined = rsvpData.guests === "0";
    submitForm("rsvp", {
      Name: rsvpData.name,
      Attendance: declined ? "Not attending" : "Attending",
      Guests: rsvpData.guests,
    });
  };

  const submitWish = async (e: React.FormEvent) => {
    e.preventDefault();
    const sent = await submitForm("wish", { Name: wishData.name, Message: wishData.message });
    if (sent) setWishData((prev) => ({ ...prev, message: "" }));
  };

  const openInvitation = () => {
    setIsOpened(true);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play failed", e));
    }
  };

  useEffect(() => {
    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & {
      connection?: {
        saveData?: boolean;
        effectiveType?: string;
        addEventListener?: (type: string, listener: () => void) => void;
        removeEventListener?: (type: string, listener: () => void) => void;
      };
    }).connection;
    const getDeviceMemory = () => (navigator as Navigator & { deviceMemory?: number }).deviceMemory;

    const updatePerformanceMode = () => {
      const constrainedNetwork = Boolean(connection?.saveData) || /2g/.test(connection?.effectiveType ?? "");
      const lowMemory = typeof getDeviceMemory() === "number" && getDeviceMemory()! <= 4;
      const smallScreen = window.innerWidth < 768;
      setIsLowPerformanceMode(motionMedia.matches || constrainedNetwork || lowMemory || smallScreen);
    };

    updatePerformanceMode();
    motionMedia.addEventListener("change", updatePerformanceMode);
    window.addEventListener("resize", updatePerformanceMode);
    connection?.addEventListener?.("change", updatePerformanceMode);

    return () => {
      motionMedia.removeEventListener("change", updatePerformanceMode);
      window.removeEventListener("resize", updatePerformanceMode);
      connection?.removeEventListener?.("change", updatePerformanceMode);
    };
  }, []);

  return (
    <main
      className={`h-[100dvh] w-full bg-[#FFFFFF] transition-all duration-1000 ${isOpened ? "overflow-y-auto overflow-x-hidden smooth-mobile-scroll" : "overflow-hidden flex items-center justify-center"
        } relative font-montserrat scroll-smooth sinhala-text`}
    >
      <audio ref={audioRef} src={backgroundMusic} loop />
      <MandalaFrame minimal={isLowPerformanceMode} />
      <FloatingPetals disabled={isLowPerformanceMode} />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="video-intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.05,
              transition: { duration: 1, ease: "easeInOut" }
            }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white overflow-hidden"
          >
            {/* Colorful Animated Background Flares */}
            <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-white" />

            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.15, 0.25, 0.15],
                x: [-20, 20, -20],
                y: [-20, 20, -20]
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -top-[10%] -left-[10%] w-[60%] aspect-square bg-gradient-to-br from-white/30 to-gold-100/20 blur-[120px] rounded-full"
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.1, 0.2, 0.1],
                x: [20, -20, 20],
                y: [20, -20, 20]
              }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-[15%] -right-[15%] w-[70%] aspect-square bg-gradient-to-tl from-gold-100/30 to-white/30 blur-[140px] rounded-full"
            />

            <FloatingPetals disabled={isLowPerformanceMode} vibrant={true} />

            <div className="absolute inset-0 opacity-10 paper-grain pointer-events-none" />

            {/* Background Video Strip for Mobile / Full for Desktop */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
              <div className="relative w-full h-[35vh] md:h-full group">
                <video
                  autoPlay
                  muted
                  playsInline
                  onEnded={openInvitation}
                  className="w-full h-full object-cover shadow-[0_25px_60px_-15px_rgba(0,0,0,0.2)] mix-blend-multiply"
                  src="/Use_the_uploaded_202604161807.mp4"
                />
                {/* Colorful Frame for the strip */}
                <div className="absolute inset-0 border-y-2 border-white/40 md:hidden" />
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/20 md:hidden" />
              </div>
            </div>

            {/* Soft colorful overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/20" />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="relative z-[101] mt-auto mb-7"
            >
              <LanguageToggle lang={lang} onChange={setLang} />
            </motion.div>

            {/* Interaction Button with colorful glow */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1 }}
              className="relative z-[101] mb-16 md:mb-24"
            >
              <div className="absolute -inset-3 md:-inset-4 bg-gradient-to-r from-theme-100 via-gold-100 to-theme-100 blur-2xl opacity-40 animate-pulse" />
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 1)" }}
                whileTap={{ scale: 0.95 }}
                onClick={openInvitation}
                className="group relative flex flex-col items-center gap-2 md:gap-4 bg-white/95 backdrop-blur-md border border-gold-300/70 md:border-white/60 px-8 py-3.5 md:px-14 md:py-6 rounded-full text-stone-800 shadow-[0_12px_30px_-10px_rgba(29,68,48,0.25)] md:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.12)] transition-all duration-500 hover:shadow-gold-200/30"
              >
                {/* Thin inner gold ring (mobile) */}
                <span className="md:hidden absolute inset-[3px] rounded-full border border-gold-200/80 pointer-events-none" />
                <span className="open-label font-cinzel text-[12px] md:text-[15px] tracking-[0.4em] md:tracking-[0.6em] pl-[0.4em] md:pl-[0.6em] uppercase font-bold bg-gradient-to-r from-theme-700 to-theme-900 bg-clip-text text-transparent whitespace-nowrap">
                  {t.openInvitation}
                </span>
                <div className="w-8 md:w-10 h-px md:h-[1.5px] bg-gradient-to-r from-gold-300 via-gold-400 to-gold-300 group-hover:w-20 transition-all duration-500" />
                <span className="text-[8px] md:text-[10px] uppercase tracking-[0.35em] md:tracking-[0.4em] pl-[0.35em] md:pl-[0.4em] font-bold text-gold-500 md:text-stone-400 animate-pulse">
                  {t.tapToReveal}
                </span>
              </motion.button>
            </motion.div>

            {/* Monogram with color accent */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
              <p className="font-cinzel text-[11px] tracking-[0.8em] font-bold uppercase flex flex-col items-center gap-3">
                <span className="bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 bg-clip-text text-transparent">{initials}</span>
                <span className="h-px w-8 bg-gradient-to-r from-transparent via-stone-300 to-transparent" />
              </p>
            </div>

            {/* Corner flowers */}
            <div className="absolute top-0 left-0 w-44 h-44 pointer-events-none overflow-hidden z-20">
              <img src={flowerCornerImage} className="w-full h-full object-contain -rotate-90" alt="" />
            </div>
            <div className="absolute top-0 right-0 w-44 h-44 pointer-events-none overflow-hidden z-20">
              <img src={flowerCornerImage} className="w-full h-full object-contain" alt="" />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="website-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="website-shell relative z-20 w-full"
          >
            <div className="fixed top-6 left-5 z-50">
              <LanguageToggle lang={lang} onChange={setLang} />
            </div>

            {/* Sticky Return Button */}
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => setIsOpened(false)}
              className="fixed top-6 right-6 z-50 bg-white/90 backdrop-blur-md p-3 rounded-full shadow-xl border-2 border-theme-400/40 text-theme-800 hover:bg-theme-50 transition-all hover:scale-110"
            >
              <div className="flex flex-col items-center">
                <div className="text-[8px] uppercase tracking-widest font-bold">{t.close}</div>
              </div>
            </motion.button>

            {/* Hero Section */}
            <section 
              className="min-h-[100dvh] w-full flex items-center justify-center p-4 md:p-12 relative overflow-hidden bg-center bg-cover"
              style={{ backgroundImage: "url('/ChatGPT Image Aug 29, 2026, 04_06_21 AM.png')" }}
            >
              {/* Background texture (optional, keep for effect) */}
              <div className="absolute inset-0 opacity-[0.03] paper-grain" />

              {/* Large Watermark Monogram */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.03, scale: 1 }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-cinzel text-[40vw] text-theme-900 pointer-events-none whitespace-nowrap leading-none select-none z-0"
              >
                {initials}
              </motion.div>

              {/* Central Content Container */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
                className="relative z-10 w-full max-w-[420px] min-h-[500px] h-[85vh] md:h-[80vh] flex flex-col items-center justify-center p-6 pt-12 md:p-10 md:pt-16"
              >

                <div className="mb-10" />

                <div className="flex flex-col items-center text-center space-y-4 flex-1 w-full relative z-10">
                  <div className="mb-4" />

                  <div className="space-y-0 py-4 flex-1 flex flex-col justify-center">
                    <motion.h1
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1, duration: 0.8 }}
                      className="font-playball text-[3rem] sm:text-[3.5rem] md:text-[5rem] text-stone-800 leading-[1.1] drop-shadow-sm"
                    >
                      {brideName}
                    </motion.h1>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.2, duration: 0.5 }}
                      className="font-playball text-[31px] md:text-5xl text-gold-500 italic font-light my-2 md:my-4 tracking-widest"
                    >
                      &
                    </motion.div>
                    <motion.h1
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.4, duration: 0.8 }}
                      className="font-playball text-[3rem] sm:text-[3.5rem] md:text-[5rem] text-stone-800 leading-[1.1] drop-shadow-sm"
                    >
                      {groomName}
                    </motion.h1>

                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.8, duration: 1 }}
                      className="mt-6 md:mt-10"
                    >
                      <span className="inline-block text-[10px] md:text-[13px] uppercase tracking-[0.6em] md:tracking-[0.8em] text-zinc-800 font-bold px-5 py-2 rounded-full bg-white/80 border border-theme-200/30">
                        {t.pleaseJoinUs}
                      </span>
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.8, duration: 1 }}
                    className="mt-auto pb-4 w-full flex flex-col items-center"
                  >
                    <div className="flex items-center justify-center gap-4 mb-6 opacity-70 w-full px-8">
                      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-300 to-gold-400" />
                      <div className="w-1.5 h-1.5 rotate-45 bg-gold-400 shrink-0" />
                      <div className="h-px w-full bg-gradient-to-l from-transparent via-gold-300 to-gold-400" />
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.2, duration: 1 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20 group"
              >
                <span className="text-[8px] md:text-[9px] uppercase tracking-widest text-stone-400 font-bold group-hover:text-theme-600 transition-colors">{t.begin}</span>
                <div className="w-px h-10 md:h-12 relative overflow-hidden bg-stone-200">
                  <motion.div
                    animate={{ y: [-40, 60] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="w-full h-8 bg-theme-500"
                  />
                </div>
              </motion.div>

            </section>


            {/* Wedding Details Section */}
            <section className="cv-auto py-24 md:py-32 w-full flex flex-col items-center px-4 relative">
              <div className="section-floral-overlay absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
              </div>

              <div className="max-w-[1000px] w-full flex flex-col items-center text-center relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center mb-8 md:mb-16"
                >
                  <div className="w-[2px] h-16 md:h-24 bg-gradient-to-b from-transparent via-gold-400 to-transparent mb-8 md:mb-12 shadow-[0_0_10px_rgba(207,168,79,0.35)]" />
                  <div className="text-zinc-800 text-center max-w-2xl px-6">
                    <span className="text-gold-500 block text-[10px] md:text-xs uppercase font-cinzel mb-4 md:mb-6 tracking-[0.5em] md:tracking-[0.6em] font-semibold drop-shadow-sm">
                      {t.weddingCelebration}
                    </span>
                    {guestDisplayName ? (
                      <p className="font-serif text-[21px] md:text-2xl leading-[1.8] md:leading-loose text-zinc-700 font-light italic">
                        {t.inviteBefore}
                        <span className="block my-3 md:my-4 text-[34px] md:text-5xl leading-tight font-playball not-italic text-theme-700 tracking-wide drop-shadow-sm break-words">
                          {lang === "si" ? sinhalaGuest?.displayName : guestDisplayName}
                        </span>
                        {lang === "si" && `${sinhalaGuest?.you} `}
                        {t.inviteAfter}
                      </p>
                    ) : (
                      <p className="font-serif text-[21px] md:text-2xl leading-[1.8] md:leading-loose text-zinc-700 font-light italic">
                        {t.genericInviteBefore}
                        <br className="hidden md:block" />
                        <span className="text-theme-700 font-medium block mt-2 md:mt-0 md:inline"> {t.genericInviteAfter}</span>
                      </p>
                    )}
                  </div>
                  <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mt-8 md:mt-10 shadow-[0_0_10px_rgba(207,168,79,0.35)]" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="relative mb-10 md:mb-14"
                >
                  <div className="absolute -inset-3 md:-inset-4 rounded-[2rem] bg-theme-200/35 blur-xl" />
                  <div className="relative bg-white/90 p-2.5 md:p-3 rounded-[2rem] border border-gold-200 shadow-[0_20px_50px_-20px_rgba(29,68,48,0.3)]">
                    <InviteImage
                      src={brideGroomImage}
                      alt="Bride and groom wedding illustration"
                      loading="eager"
                      className="w-[200px] h-[240px] md:w-[270px] md:h-[320px] object-cover rounded-[1.6rem] border border-theme-100"
                    />
                  </div>
                </motion.div>

                <div className="relative w-full flex flex-col md:flex-row items-center justify-center md:items-stretch gap-6 md:gap-10 my-12 md:my-20 z-10 px-2 lg:px-8">

                  {/* Bride's Card */}
                  <motion.div
                    initial={{ opacity: 0, x: -30, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true }}
                    className="relative bg-white w-full max-w-[320px] p-6 md:p-10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-theme-100/50 rounded-tl-[100px] rounded-br-[100px] md:rounded-tl-[130px] md:rounded-br-[130px] overflow-hidden group flex flex-col justify-center text-center items-center"
                  >
                    <div className="absolute inset-2 border-[1.5px] border-gold-300/70 rounded-tl-[90px] rounded-br-[90px] md:rounded-tl-[120px] md:rounded-br-[120px] pointer-events-none shadow-[inset_0_0_15px_rgba(207,168,79,0.12)]" />
                    <div className="absolute inset-0 opacity-[0.02] paper-grain pointer-events-none" />
                    <div className="relative z-10 space-y-4 py-8 md:py-12">
                      <div className="space-y-2">
                        {lang === "en" && <p className="text-[7px] md:text-[8px] uppercase tracking-[0.4em] font-bold text-stone-400">{t.daughterOf}</p>}
                        <p className="text-[13px] md:text-sm font-cinzel text-stone-600 tracking-wide leading-relaxed">{info.brideParents[0]}<br />{info.brideParents[1]}</p>
                        {/* Sinhala reads "parents' ... beloved daughter" */}
                        {lang === "si" && <p className="text-[7px] md:text-[8px] uppercase tracking-[0.4em] font-bold text-stone-400">{t.daughterOf}</p>}
                      </div>
                      <h3 className="text-[49px] md:text-7xl font-playball text-theme-800 group-hover:scale-110 transition-transform duration-700 pt-6 drop-shadow-sm">{brideName}</h3>
                    </div>
                  </motion.div>

                  {/* Vertical Divider / AMPERSAND */}
                  <div className="flex flex-row md:flex-col items-center justify-center gap-4 py-4 md:py-0 relative z-20">
                    <div className="hidden md:block w-px h-32 bg-gradient-to-t from-theme-300 to-transparent" />
                    <motion.div
                      initial={{ scale: 0, rotate: -45 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                      className="w-16 h-16 md:w-24 md:h-24 bg-gradient-to-br from-theme-500 to-theme-700 rounded-full flex items-center justify-center shadow-xl shadow-theme-900/20 border-4 border-gold-200"
                    >
                      <span className="text-[31px] md:text-5xl font-playball text-white md:-mt-1 drop-shadow-md">&</span>
                    </motion.div>
                    <div className="hidden md:block w-px h-32 bg-gradient-to-b from-theme-300 to-transparent" />
                  </div>

                  {/* Groom's Card - Offset structurally on desktop */}
                  <motion.div
                    initial={{ opacity: 0, x: 30, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="relative bg-white w-full max-w-[320px] p-6 md:p-10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-theme-100/50 rounded-tr-[100px] rounded-bl-[100px] md:rounded-tr-[130px] md:rounded-bl-[130px] overflow-hidden group flex flex-col justify-center text-center items-center md:mt-24"
                  >
                    <div className="absolute inset-2 border-[1.5px] border-gold-300/70 rounded-tr-[90px] rounded-bl-[90px] md:rounded-tr-[120px] md:rounded-bl-[120px] pointer-events-none shadow-[inset_0_0_15px_rgba(207,168,79,0.12)]" />
                    <div className="absolute inset-0 opacity-[0.02] paper-grain pointer-events-none" />
                    <div className="relative z-10 space-y-4 py-8 md:py-12">
                      <div className="space-y-2">
                        {lang === "en" && <p className="text-[7px] md:text-[8px] uppercase tracking-[0.4em] font-bold text-stone-400">{t.sonOf}</p>}
                        <p className="text-[13px] md:text-sm font-cinzel text-stone-600 tracking-wide leading-relaxed">{info.groomParents[0]}<br />{info.groomParents[1]}</p>
                        {/* Sinhala reads "parents' ... beloved son" */}
                        {lang === "si" && <p className="text-[7px] md:text-[8px] uppercase tracking-[0.4em] font-bold text-stone-400">{t.sonOf}</p>}
                      </div>
                      <h3 className="text-[49px] md:text-7xl font-playball text-theme-800 group-hover:scale-110 transition-transform duration-700 pt-6 drop-shadow-sm">{groomName}</h3>
                    </div>
                  </motion.div>
                </div>

                {/* Date & Time Luxury Layout */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center space-y-6 md:space-y-10 mt-2 md:mt-16 w-full"
                >
                  <div className="w-1.5 h-1.5 rotate-45 bg-gold-400" />

                  <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-32 text-center w-full max-w-4xl px-4">
                    <div className="flex flex-col items-center flex-1">
                      <Calendar className="w-6 h-6 md:w-8 md:h-8 text-gold-500 mb-2 md:mb-4 opacity-80" />
                      <p className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-stone-400 font-bold mb-1 md:mb-3">{t.theDate}</p>
                      <p className="font-cinzel text-[21px] md:text-3xl text-theme-900 tracking-widest font-bold whitespace-nowrap">{wedding.date}</p>
                      <p className="font-cinzel text-[19px] md:text-xl text-theme-600 tracking-[0.3em] font-normal mt-1 md:mt-2">{info.day.toUpperCase()}</p>
                    </div>

                    <div className="hidden md:flex flex-col items-center gap-3">
                      <div className="w-px h-12 bg-theme-200" />
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                      <div className="w-px h-12 bg-theme-200" />
                    </div>

                    <div className="md:hidden flex flex-row items-center gap-3">
                      <div className="h-px w-10 bg-theme-200" />
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                      <div className="h-px w-10 bg-theme-200" />
                    </div>

                    <div className="flex flex-col items-center flex-1">
                      <Clock className="w-6 h-6 md:w-8 md:h-8 text-gold-500 mb-2 md:mb-4 opacity-80" />
                      <p className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-stone-400 font-bold mb-1 md:mb-3">{t.theTime}</p>
                      <p className="font-cinzel text-[21px] md:text-3xl text-theme-900 tracking-widest font-bold whitespace-nowrap">{info.startTime}</p>
                      <p className="font-cinzel text-[13px] md:text-sm text-theme-600 tracking-[0.2em] mt-1 md:mt-3 uppercase">{info.untilTime}</p>
                    </div>
                  </div>

                  {/* Poruwa Ceremony Highlight */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mt-8 md:mt-24 pt-6 md:pt-12 border-t border-theme-100/60 w-full max-w-[320px] md:max-w-xl flex flex-col items-center relative"
                  >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FFFFFF] px-6">
                      <Sparkles className="w-6 h-6 text-gold-400" />
                    </div>

                    <div className="space-y-4 flex flex-col items-center">
                      <p className="text-[10px] md:text-[12px] uppercase tracking-[0.5em] text-stone-400 font-bold">{t.auspicious}</p>
                      <h4 className="font-cinzel text-[25px] md:text-4xl text-theme-900 tracking-[0.3em] font-bold drop-shadow-sm px-4 text-center">{t.poruwa.toUpperCase()}</h4>

                      <div className="flex items-center gap-6 mt-6">
                        <div className="w-12 md:w-20 h-[1.5px] bg-gradient-to-r from-transparent to-gold-300" />
                        <div className="flex flex-col items-center">
                          <p className="font-cinzel text-[21px] md:text-2xl text-theme-700 font-bold tracking-[0.2em]">{info.poruwaTime}</p>
                          <p className="text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-gold-500 font-bold mt-1 empty:hidden">{t.onwards}</p>
                        </div>
                        <div className="w-12 md:w-20 h-[1.5px] bg-gradient-to-l from-transparent to-gold-300" />
                      </div>
                    </div>

                    {/* Decorative element below */}
                    <div className="mt-6 md:mt-10 flex items-center gap-2 opacity-30">
                      <div className="w-1.5 h-1.5 rounded-full bg-theme-300" />
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                      <div className="w-1.5 h-1.5 rounded-full bg-theme-300" />
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </section>

            {/* Countdown Section */}
            <section className="cv-auto py-24 md:py-36 bg-white relative border-y border-theme-100/30 flex flex-col items-center overflow-hidden">
              {/* Premium Background Elements */}
              <div className="absolute inset-0 opacity-[0.03] paper-grain pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] aspect-square bg-gold-100 blur-[120px] rounded-full opacity-20 pointer-events-none" />

              <div className="w-full max-w-[1000px] px-4 flex flex-col items-center text-center relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="relative w-full flex flex-col items-center"
                >
                  {/* Watermark text */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-playball text-[12vw] md:text-[140px] text-theme-100/50 whitespace-nowrap pointer-events-none z-0 select-none">
                    {t.forever}
                  </div>

                  <div className="flex items-center gap-4 md:gap-8 justify-center relative z-10 w-full mb-6 mt-4 opacity-70">
                    <div className="h-[2px] w-16 md:w-32 bg-gradient-to-r from-transparent to-gold-400 shadow-[0_0_8px_rgba(207,168,79,0.45)]" />
                    <div className="w-2 h-2 rotate-45 bg-theme-600 shrink-0" />
                    <div className="h-[2px] w-16 md:w-32 bg-gradient-to-l from-transparent to-gold-400 shadow-[0_0_8px_rgba(207,168,79,0.45)]" />
                  </div>

                  <h2 className="font-cinzel text-[31px] md:text-5xl text-theme-900 mb-8 relative z-10 tracking-widest font-bold drop-shadow-sm px-4 leading-[1.4]">
                    {t.waitForThe} <span className="inline-block font-playball text-theme-700 italic lowercase tracking-normal text-[37px] md:text-7xl ml-2">{t.magic}</span>
                  </h2>

                  <p className="text-[10px] md:text-[11px] uppercase tracking-[0.5em] text-theme-600 font-bold bg-white/80 backdrop-blur-sm px-8 py-3 rounded-full border border-theme-200/50 inline-flex items-center gap-3 shadow-[0_4px_15px_-5px_rgba(0,0,0,0.05)] relative z-10">
                    <span className="w-1 h-1 rounded-full bg-gold-400 animate-pulse" />
                    {t.countingDown}
                    <span className="w-1 h-1 rounded-full bg-gold-400 animate-pulse" />
                  </p>
                </motion.div>

                <CountdownTimer lang={lang} />
              </div>
            </section>

            {/* Venue Location Section */}
            <section className="cv-auto py-24 md:py-36 bg-[#FFFFFF] relative overflow-hidden">
              {/* Decorative Background */}
              <div className="absolute inset-0 opacity-5 paper-grain pointer-events-none" />
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-theme-200 blur-[150px] rounded-full opacity-20 pointer-events-none" />

              <div className="container mx-auto px-6 max-w-6xl relative z-10">
                <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="space-y-8 flex flex-col items-start"
                  >
                    <div className="flex flex-col items-start gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-[2px] bg-gold-400 shadow-[0_0_8px_rgba(207,168,79,0.45)]" />
                        <span className="text-theme-600 font-bold uppercase tracking-[0.4em] text-[9px] md:text-[11px]">{t.theVenue}</span>
                      </div>
                      <h2 className="font-playball text-[3.5rem] sm:text-[4rem] md:text-[5.5rem] text-theme-900 leading-[1] drop-shadow-sm ml-[-4px]">
                        {info.hall}
                      </h2>
                    </div>

                    <div className="space-y-6 pt-4 relative">
                      <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-theme-300 to-transparent" />

                      <div className="pl-8 space-y-4">
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-sm border border-theme-100 absolute -left-5 top-0">
                          <MapPin className="w-4 h-4 text-gold-500" />
                        </div>
                        <p className="text-[19px] md:text-xl text-stone-700 font-cinzel font-medium leading-relaxed tracking-wide">
                          {info.address[0]}<br />
                          {info.address[1]}<br />
                          {info.address[2]}
                        </p>
                      </div>

                      <div className="pl-8 space-y-4 pt-4 text-stone-500 text-[15px] md:text-base tracking-wide font-light leading-relaxed">
                        {t.venueNote}
                      </div>
                    </div>

                    <div className="pt-8 w-full md:w-auto">
                      <button
                        onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${mapQuery}`, '_blank')}
                        className="w-full md:w-auto flex items-center justify-center gap-4 bg-theme-800 text-white border border-gold-400 px-10 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs hover:bg-theme-900 hover:shadow-xl hover:shadow-theme-900/20 transition-all duration-300 group"
                      >
                        <MapPin className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-300" />
                        {t.getDirections}
                      </button>
                    </div>
                  </motion.div>

                  {/* Arched Map Container */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative w-full max-w-[450px] mx-auto aspect-[4/5] md:aspect-[3/4] rounded-t-full rounded-b-[2rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] border-[12px] border-white bg-theme-100 overflow-hidden group"
                  >
                    <div className="absolute inset-0 border border-gold-200 rounded-t-full rounded-b-[1.5rem] pointer-events-none z-10" />

                    {/* Shows through until the map has loaded */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-8 text-center text-theme-800" aria-hidden="true">
                      <MapPin className="w-8 h-8 text-gold-500" />
                      <p className="text-base leading-relaxed">{info.address[1]}<br />{info.address[2]}</p>
                    </div>
                    <iframe
                      src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                      title={wedding.mapQuery}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full border-0"
                    />
                  </motion.div>
                </div>
              </div>
            </section>

            {/* RSVP Section */}
            <section className="cv-auto py-24 md:py-36 bg-theme-900 text-white relative overflow-hidden flex flex-col items-center">
              {/* Opulent dark background */}
              <div className="absolute inset-0 opacity-10 paper-grain pointer-events-none" />
              <div className="absolute top-0 right-0 w-[60vw] h-[60vw] max-w-[800px] bg-theme-800 blur-[150px] rounded-full opacity-30 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-[60vw] h-[60vw] max-w-[800px] bg-theme-900 blur-[150px] rounded-full opacity-40 pointer-events-none" />

              <div className="container mx-auto px-4 max-w-2xl text-center relative z-10 w-full">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center"
                >
                  <p className="text-[10px] md:text-[12px] uppercase tracking-[0.5em] md:tracking-[0.8em] text-gold-300 font-bold mb-6">{t.willYouJoin}</p>
                  <h2 className="font-playball text-[3.5rem] sm:text-[4rem] md:text-[5.5rem] text-white mb-6 drop-shadow-md">{t.rsvpTitle}</h2>
                  <div className="flex items-center gap-4 justify-center w-full mb-8 opacity-60">
                    <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-gold-300" />
                    <div className="w-1.5 h-1.5 rotate-45 bg-gold-300" />
                    <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-gold-300" />
                  </div>
                  <p className="text-stone-300 text-[15px] md:text-base max-w-md mx-auto leading-relaxed mb-16 tracking-wide font-light">
                    {t.rsvpNote}
                  </p>

                  {/* Premium RSVP Form */}
                  <div className="w-full bg-white/5 backdrop-blur-md p-6 sm:p-8 md:p-12 rounded-[2rem] border border-white/10 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)]">
                    <form className="space-y-8 text-left" onSubmit={submitRsvp}>
                      <div className="space-y-3">
                        <label className="text-[8px] md:text-[10px] uppercase tracking-[0.3em] font-bold text-theme-200 ml-2" htmlFor="rsvp-name">{t.fullName}</label>
                        <input
                          id="rsvp-name"
                          type="text"
                          required
                          value={rsvpData.name}
                          onChange={(e) => setRsvpData({ ...rsvpData, name: e.target.value })}
                          placeholder={t.yourName}
                          className="w-full bg-transparent border-b border-white/20 px-2 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-gold-300 transition-colors font-cinzel text-[19px] md:text-xl tracking-wide"
                        />
                      </div>

                      <div className="space-y-3">
                        <label className="text-[8px] md:text-[10px] uppercase tracking-[0.3em] font-bold text-theme-200 ml-2" htmlFor="rsvp-guests">{t.guests}</label>
                        <div className="relative">
                          <select
                            id="rsvp-guests"
                            value={rsvpData.guests}
                            onChange={(e) => setRsvpData({ ...rsvpData, guests: e.target.value })}
                            className="w-full bg-transparent border-b border-white/20 px-2 py-3 text-white focus:outline-none focus:border-gold-300 transition-colors font-cinzel text-[19px] md:text-xl tracking-wide appearance-none cursor-pointer"
                          >
                            {t.guestOptions.map((label, i) => (
                              <option key={i} value={i + 1} className="bg-theme-900 text-white">{label}</option>
                            ))}
                            <option value="0" className="bg-theme-900 text-gold-300">{t.decline}</option>
                          </select>
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                            <div className="w-2 h-2 border-r border-b border-gold-300 rotate-45 transform -translate-y-[25%]" />
                          </div>
                        </div>
                      </div>

                      <div className="pt-10">
                        <button
                          disabled={status.rsvp === "sending"}
                          className="w-full bg-gradient-to-r from-gold-300 via-gold-200 to-gold-300 text-theme-900 py-5 rounded-full font-bold uppercase tracking-[0.3em] text-[10px] md:text-sm hover:bg-white hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 group inline-flex justify-center items-center gap-4"
                        >
                          {status.rsvp === "sending" ? t.sending : status.rsvp === "success" ? t.thankYouShort : t.sendRsvp}
                        </button>
                        <p role="status" className="mt-4 text-center text-sm text-gold-200 empty:hidden">
                          {status.rsvp === "success" && t.rsvpSuccess}
                          {status.rsvp === "error" && t.rsvpError}
                        </p>
                      </div>
                    </form>
                  </div>

                  {/* Contacts */}
                  <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
                    {[
                      { name: brideName, phone: wedding.bridePhone },
                      { name: groomName, phone: wedding.groomPhone },
                    ].map((contact) => (
                      <a
                        key={contact.phone}
                        href={`tel:${contact.phone}`}
                        className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-gold-300/50 text-white hover:bg-white/10 transition-colors"
                      >
                        <Phone className="w-4 h-4 text-gold-300" />
                        <span className="text-sm tracking-wide">{contact.name}: {contact.phone}</span>
                      </a>
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Wishing Section and Footer Wrapper */}
            <div className="relative bg-[#FFFFFF]">
              <div className="absolute inset-0 opacity-[0.03] paper-grain pointer-events-none" />

              <section className="cv-auto py-24 md:py-36 relative flex flex-col items-center overflow-hidden">

                <div className="container mx-auto px-4 max-w-4xl text-center relative z-10 w-full">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center"
                  >
                    {/* Wishes are saved to the Google Sheet only and are never shown here */}
                    <p className="text-[10px] md:text-[12px] uppercase tracking-[0.5em] text-gold-600 font-bold mb-6">{t.shareYourLove}</p>
                    <h2 className="font-playball text-[3rem] md:text-[4.5rem] leading-tight text-theme-900 mb-6">{t.wishesTitle}</h2>
                    <p className="text-stone-600 text-[15px] md:text-base max-w-md mx-auto leading-relaxed mb-12 tracking-wide">
                      {t.wishesNote}
                    </p>
                    <form
                      onSubmit={submitWish}
                      className="w-full max-w-2xl space-y-8 text-left bg-white p-6 sm:p-8 md:p-12 rounded-[2rem] border border-gold-200 shadow-[0_20px_50px_-20px_rgba(29,68,48,0.3)]"
                    >
                      <div className="space-y-3">
                        <label htmlFor="wish-name" className="text-[10px] uppercase tracking-[0.3em] font-bold text-theme-700 ml-2">{t.yourName}</label>
                        <input
                          id="wish-name"
                          type="text"
                          required
                          value={wishData.name}
                          onChange={(e) => setWishData({ ...wishData, name: e.target.value })}
                          placeholder={t.yourName}
                          className="w-full bg-transparent border-b border-theme-300 px-2 py-3 text-theme-900 placeholder:text-stone-400 focus:outline-none focus:border-gold-500 transition-colors text-base md:text-lg"
                        />
                      </div>
                      <div className="space-y-3">
                        <label htmlFor="wish-message" className="text-[10px] uppercase tracking-[0.3em] font-bold text-theme-700 ml-2">{t.yourWish}</label>
                        <textarea
                          id="wish-message"
                          required
                          rows={4}
                          maxLength={1000}
                          value={wishData.message}
                          onChange={(e) => setWishData({ ...wishData, message: e.target.value })}
                          placeholder={t.wishPlaceholder}
                          className="w-full bg-transparent border-b border-theme-300 px-2 py-3 text-theme-900 placeholder:text-stone-400 focus:outline-none focus:border-gold-500 transition-colors text-base md:text-lg resize-none"
                        />
                      </div>
                      <div>
                        <button
                          disabled={status.wish === "sending"}
                          className="w-full bg-theme-800 text-white border border-gold-400 py-5 rounded-full font-bold uppercase tracking-[0.3em] text-[10px] md:text-sm hover:bg-theme-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          {status.wish === "sending" ? t.sending : t.sendWishes}
                        </button>
                        <p role="status" className="mt-4 text-center text-sm text-theme-700 empty:hidden">
                          {status.wish === "success" && t.wishSuccess}
                          {status.wish === "error" && t.wishError}
                        </p>
                      </div>
                    </form>

                    <div className="mt-24 md:mt-36 space-y-6 flex flex-col items-center relative w-full">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-playball text-[22vw] md:text-[220px] text-theme-100/40 whitespace-nowrap pointer-events-none z-0 select-none">
                        {t.thankYou}
                      </div>
                      <p className="text-[9px] md:text-[11px] uppercase tracking-[0.8em] text-theme-600 font-bold relative z-10 bg-[#FFFFFF] px-6 py-2 rounded-full border border-theme-100/50 shadow-sm">{t.withLove}</p>
                      <h3 className="font-playball text-[3.2rem] sm:text-6xl md:text-8xl text-theme-900 relative z-10 drop-shadow-sm px-4 pt-4 leading-none">{coupleNames}</h3>
                    </div>
                  </motion.div>
                </div>
              </section>

              {/* Footer */}
              <footer className="py-20 border-t border-theme-200/30 text-center relative z-10 space-y-6">
                <p className="text-[9px] md:text-[11px] uppercase tracking-[0.5em] text-stone-500 font-bold">
                  © 2027 {coupleNames}. {t.rights}
                </p>

                <div className="flex flex-col items-center gap-2 pt-8">
                  <a
                    href="https://wa.me/94707819074"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center"
                  >
                    <span className="text-[8px] md:text-[10px] uppercase tracking-[0.4em] text-stone-400 font-bold group-hover:text-theme-600 transition-colors">
                      {t.designBy}
                    </span>
                    <span className="font-playball text-[25px] md:text-3xl text-theme-800 group-hover:scale-110 transition-transform duration-500">
                      invitemint
                    </span>
                    <span className="text-[9px] md:text-[11px] tracking-[0.2em] text-stone-400 font-medium mt-1">
                      +94 70 781 9074
                    </span>
                    <div className="w-8 h-px bg-gold-400 group-hover:w-20 transition-all duration-500 mt-2" />
                  </a>
                </div>
              </footer>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slow-very {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow linear infinite;
        }
        .animate-spin-slow-very {
          animation: spin-slow-very linear infinite;
        }
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #FFFFFF;
        }
        ::-webkit-scrollbar-thumb {
          background: #8dbda0;
          border-radius: 10px;
        }
      `}} />
    </main>
  );
}
