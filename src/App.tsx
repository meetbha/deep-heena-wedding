import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { CalendarHeart, MapPin, Music, Phone, Sparkles as SparkleIcon, Navigation, Heart, Gem, Flower2, Leaf, Flame, UtensilsCrossed, HeartHandshake } from "lucide-react";
import saveDateUrl from "./assets/b58f5a6e55a91caf-image_058434d12218.webp";
import palaceUrl from "./assets/95fa5a1502f13c03-image_c22a694237db.webp";
import finaleUrl from "./assets/4c77ae0c64f8a6d3-image_38670960-82CB-4CE8-A45A-FC5064E7ADB4.jpeg";
import musicUrl from "./assets/e64c12556c62064f-Jashn_E_Bahara_Instrumental_m4r.m4a";

const VENUE = "શ્રી સૌરાષ્ટ્ર કડવા પાટીદાર સમાજ, NH-48, ધરમપુર ચોકડી, વલસાડ";
const MAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(VENUE)}`;

const SCHEDULE = [
  { gu: "સગપણ વિધિ", en: "Sagpan Vidhi", time: "9:05", ampm: "AM", Icon: Gem },
  { gu: "ગણેશ પૂજન", en: "Ganesh Pujan", time: "9:35", ampm: "AM", Icon: Flower2 },
  { gu: "માંડવા મુહૂર્ત", en: "Mandva Muhurat", time: "10:05", ampm: "AM", Icon: Leaf },
  { gu: "યજ્ઞોપવિત / ગ્રહશાંતિ", en: "Yagnopavit · Grahshanti", time: "10:45", ampm: "AM", Icon: Flame },
  { gu: "સ્વરૂચી ભોજન", en: "Swaruchi Bhojan", time: "12:00", ampm: "PM", Icon: UtensilsCrossed },
  { gu: "હસ્તમેળાપ", en: "Hastmelap", time: "2:35", ampm: "PM", Icon: HeartHandshake },
];

/* ---------- helpers ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.14 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Sparkles({ n = 7 }: { n?: number }) {
  const items = useMemo(() => Array.from({ length: n }, (_, i) => ({
    left: `${(i * 37 + 9) % 92}%`, top: `${(i * 29 + 6) % 86}%`,
    size: 11 + (i % 3) * 6, delay: `${(i % 5) * 0.55}s`,
  })), [n]);
  return <>{items.map((s, i) => (
    <span key={i} className="sparkle" style={{ left: s.left, top: s.top, fontSize: s.size, animationDelay: s.delay }}>✦</span>
  ))}</>;
}

/** A little cluster of soft petals, used as floral ornament. */
function PetalCluster({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  const petals = [
    { x: 0, y: 14, s: 22, r: -38 }, { x: 20, y: 2, s: 27, r: -12 },
    { x: 44, y: 6, s: 20, r: 16 }, { x: 62, y: 20, s: 15, r: 42 },
    { x: 12, y: 30, s: 15, r: -58 }, { x: 38, y: 28, s: 13, r: 4 },
  ];
  return (
    <span className={`pointer-events-none absolute block h-14 w-20 ${className}`} aria-hidden
      style={flip ? { transform: "scaleX(-1)" } : undefined}>
      {petals.map((p, i) => (
        <span key={i} className="cluster-petal"
          style={{ left: p.x, top: p.y, width: p.s, height: p.s * 1.25, transform: `rotate(${p.r}deg)`, animationDelay: `${i * 0.45}s` }} />
      ))}
    </span>
  );
}

/** Soft blush petals falling continuously across the whole page.
    Pure decoration: pointer-events none, so nothing is ever blocked. */
function PetalRain() {
  const petals = useMemo(() => Array.from({ length: 16 }, (_, i) => ({
    left: `${(i * 61 + 7) % 97}%`,
    size: 10 + (i % 4) * 4,
    dur: `${9 + (i % 5) * 1.7}s`,
    delay: `${-(i * 1.35)}s`,
    drift: `${((i % 5) - 2) * 18}px`,
    o: 0.5 + (i % 3) * 0.16,
  })), []);
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden>
      {petals.map((p, i) => (
        <span key={i} className="fall-petal"
          style={{ left: p.left, width: p.size, height: p.size * 1.3, animationDuration: p.dur, animationDelay: p.delay, opacity: p.o, "--drift": p.drift } as CSSProperties} />
      ))}
    </div>
  );
}

function FloralDivider() {
  return (
    <div className="flex items-center justify-center gap-3" aria-hidden>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-[var(--gold)]" />
      <Flower2 size={19} className="text-[var(--rose)]" />
      <Heart size={14} className="heartbeat fill-[var(--rose)] text-[var(--rose)]" />
      <Flower2 size={19} className="text-[var(--rose)]" />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-[var(--gold)]" />
    </div>
  );
}

function Milestone({ label, sub }: { label: string; sub: string }) {
  return (
    <div className="reveal pop relative z-10 flex flex-col items-center py-2 text-center">
      <span className="grid h-11 w-11 place-items-center rounded-full border border-[var(--gold)] bg-[var(--surface)] text-[var(--rose)] shadow-md shadow-pink-200">
        <MapPin size={20} />
      </span>
      <p className="mt-1 text-[13px] font-bold uppercase tracking-[0.22em] text-[var(--rose)]">{label}</p>
      <p className="text-base italic text-[var(--ink)]/70">{sub}</p>
    </div>
  );
}

/* ---------- countdown ---------- */
function useCountdown() {
  const target = useMemo(() => new Date("2027-01-24T09:05:00+05:30").getTime(), []);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const d = Math.max(0, target - now);
  return [
    { v: Math.floor(d / 86400000), l: "Days" },
    { v: Math.floor(d / 3600000) % 24, l: "Hours" },
    { v: Math.floor(d / 60000) % 60, l: "Minutes" },
    { v: Math.floor(d / 1000) % 60, l: "Seconds" },
  ];
}

/* ---------- scratch card ---------- */
function ScratchCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const scratching = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const [touched, setTouched] = useState(false);

  const paint = useCallback(() => {
    const c = canvasRef.current, w = wrapRef.current;
    if (!c || !w) return;
    const r = w.getBoundingClientRect();
    c.width = Math.round(r.width); c.height = Math.round(r.height);
    const ctx = c.getContext("2d"); if (!ctx) return;
    const g = ctx.createLinearGradient(0, 0, c.width, c.height);
    g.addColorStop(0, "#e8a7bd"); g.addColorStop(0.45, "#f3c3d2"); g.addColorStop(0.6, "#e8c87a"); g.addColorStop(1, "#dd8fab");
    ctx.fillStyle = g; ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = "rgba(255,255,255,.5)";
    for (let i = 0; i < 90; i++) {
      ctx.beginPath();
      ctx.arc((i * 53) % c.width, (i * 37) % c.height, 1.6 + (i % 3), 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#8e3a56";
    ctx.textAlign = "center";
    ctx.font = `600 ${Math.max(19, c.width / 15)}px Georgia, serif`;
    ctx.fillText("✦  Scratch to reveal  ✦", c.width / 2, c.height / 2 - 4);
    ctx.font = `italic ${Math.max(14, c.width / 22)}px Georgia, serif`;
    ctx.fillStyle = "rgba(142,58,86,.75)";
    ctx.fillText("our special day is hiding here…", c.width / 2, c.height / 2 + 26);
  }, []);

  useEffect(() => { paint(); const t = setTimeout(paint, 350); return () => clearTimeout(t); }, [paint]);

  const erase = (clientX: number, clientY: number) => {
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    const r = c.getBoundingClientRect();
    const x = (clientX - r.left) * (c.width / r.width);
    const y = (clientY - r.top) * (c.height / r.height);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath(); ctx.arc(x, y, 30, 0, Math.PI * 2); ctx.fill();
    setTouched(true);
  };

  const checkDone = () => {
    const c = canvasRef.current; if (!c || revealed) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    try {
      const data = ctx.getImageData(0, 0, c.width, c.height).data;
      let clear = 0, total = 0;
      for (let i = 3; i < data.length; i += 64) { total++; if (data[i] < 40) clear++; }
      if (total && clear / total > 0.42) setRevealed(true);
    } catch { /* ignore */ }
  };

  return (
    <div>
      <div ref={wrapRef} className="gold-frame relative mx-auto h-52 w-full max-w-md touch-none select-none overflow-hidden rounded-[26px] bg-gradient-to-br from-[#fff6ec] via-[#fdeef2] to-[#fbe3c9]">
        <Sparkles n={6} />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <p className="text-[13px] font-bold uppercase tracking-[0.3em] text-[var(--gold)]">Save the Date</p>
          <p className="font-script mt-1 text-[clamp(2.6rem,11vw,3.6rem)] leading-none text-[var(--deep)]">24 January 2027</p>
          <p className="mt-2 flex items-center gap-1.5 text-lg italic">
            Sunday · See You There <Heart size={17} className="heartbeat fill-[var(--rose)] text-[var(--rose)]" />
          </p>
        </div>
        <canvas ref={canvasRef} aria-label="Scratch card hiding the wedding date"
          className={`absolute inset-0 h-full w-full cursor-pointer transition-opacity duration-700 ${revealed ? "pointer-events-none opacity-0" : "opacity-100"}`}
          onPointerDown={(e) => { scratching.current = true; (e.target as HTMLElement).setPointerCapture(e.pointerId); erase(e.clientX, e.clientY); }}
          onPointerMove={(e) => { if (scratching.current) erase(e.clientX, e.clientY); }}
          onPointerUp={() => { scratching.current = false; checkDone(); }}
          onPointerCancel={() => { scratching.current = false; }} />
      </div>
      <div className="mt-4 flex items-center justify-center gap-3">
        {!revealed ? (
          <button type="button" onClick={() => setRevealed(true)}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)] bg-white/80 px-5 py-2 text-base font-bold text-[var(--deep)] shadow-sm transition active:scale-95">
            {touched ? "Reveal it all" : "Or tap to reveal"} <SparkleIcon size={16} className="text-[var(--gold)]" />
          </button>
        ) : (
          <p className="reveal in flex items-center gap-2 text-lg font-semibold italic text-[var(--rose)]">
            Sunday, 24 January 2027 — see you there! <SparkleIcon size={18} className="text-[var(--gold)]" />
          </p>
        )}
      </div>
    </div>
  );
}

/* ---------- app ---------- */
export default function App() {
  const [entered, setEntered] = useState(false);
  const [doorsGone, setDoorsGone] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [flipped, setFlipped] = useState<number | null>(null);
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number }[]>([]);
  const burstIdRef = useRef(0);
  const [scroll, setScroll] = useState({ y: 0, p: 0 });
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const entryRecordedRef = useRef(false);
  const entryKeyRef = useRef<string | null>(null);
  const countdown = useCountdown();
  useReveal();


  /* One song only — the attached "Kehne Ko Jashn Bahara Hai" instrumental
     file, played softly on a loop starting from the entry tap. */
  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = true;
    audio.volume = 0.55;
    audio.play()
      .then(() => { setMusicOn(true); })
      .catch(() => { setMusicOn(false); });
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || audio.paused) { startMusic(); return; }
    audio.pause();
    setMusicOn(false);
  }, [startMusic]);

  useEffect(() => () => { audioRef.current?.pause(); }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScroll({ y: window.scrollY, p: max > 0 ? Math.min(1, window.scrollY / max) : 0 });
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const enter = () => {
    startMusic();
    setEntered(true);
    setTimeout(() => setDoorsGone(true), 850);
  };

  /* tapping the travelling heart sends a little burst of hearts floating up */
  const sendLove = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = ++burstIdRef.current;
    setBursts((b) => [...b.slice(-5), { id, x: r.left + r.width / 2, y: r.top + r.height / 2 }]);
    setTimeout(() => setBursts((b) => b.filter((bb) => bb.id !== id)), 1600);
  };

  const heartLeft = 50 + Math.sin(scroll.p * Math.PI * 5) * 26;

  return (
    <div data-safe-area-inset-root className="relative min-h-screen overflow-x-clip"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", background: "linear-gradient(180deg,#fff9f2 0%,#fdeef2 34%,#fff6ec 62%,#fde7ee 100%)" }}>

      {/* soft parallax light blooms drifting against the scroll */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <div className="bloom absolute -left-24 top-24 h-72 w-72" />
        <div className="bloom absolute -right-20 top-[620px] h-60 w-60" style={{ transform: `translateY(${scroll.y * -0.06}px)` }} />
        <div className="bloom absolute -left-28 top-[1500px] h-80 w-80" style={{ transform: `translateY(${scroll.y * -0.04}px)` }} />
        <div className="bloom absolute -right-24 top-[2400px] h-64 w-64" />
        <div className="bloom absolute -left-24 bottom-40 h-72 w-72" style={{ transform: `translateY(${scroll.y * -0.03}px)` }} />
      </div>

      {/* petals falling continuously over everything, never blocking a tap */}
      <PetalRain />

      {/* winding golden thread that draws itself down the page */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-[min(92vw,560px)] -translate-x-1/2" aria-hidden>
        <svg className="h-full w-full" viewBox="0 0 100 1000" preserveAspectRatio="none">
          <path d="M50,-10 C92,90 8,170 50,270 C92,370 8,450 50,550 C92,650 8,730 50,830 C85,915 20,960 50,1010"
            fill="none" stroke="#f3c9d6" strokeWidth="2.6" strokeDasharray="1.6 2.2" vectorEffect="non-scaling-stroke" opacity="0.9" />
          <path d="M50,-10 C92,90 8,170 50,270 C92,370 8,450 50,550 C92,650 8,730 50,830 C85,915 20,960 50,1010"
            fill="none" stroke="#c49a3f" strokeWidth="2.4" pathLength={100}
            strokeDasharray={100} strokeDashoffset={100 - scroll.p * 100} strokeLinecap="round" opacity="0.75" />
        </svg>
        {/* a small heart medallion travelling the thread as you scroll */}
        <button type="button" onClick={sendLove} aria-label="Send love — tap for hearts"
          className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-[top,left] duration-150 ease-linear"
          style={{ top: `${2 + scroll.p * 94}%`, left: `${heartLeft}%` }}>
          <span className="pulse-ring grid h-10 w-10 place-items-center rounded-full border border-[var(--gold2)] bg-[var(--surface)] shadow-lg shadow-pink-300/60 transition active:scale-90">
            <Heart size={17} className="heartbeat fill-[var(--rose)] text-[var(--rose)]" />
          </span>
        </button>
      </div>

      <main className="relative z-10 mx-auto w-full max-w-2xl px-5 pb-24">
        <Milestone label="The Date" sub="a little secret, hidden under gold" />

        {/* SCRATCH — first page after entry, date hidden until scratched */}
        <section className="reveal left relative rounded-[30px] bg-white/70 px-4 py-7 shadow-xl shadow-pink-200/50 backdrop-blur-sm sm:px-7">
          <Sparkles n={5} />
          <h2 className="font-script text-center text-[clamp(2.3rem,10vw,3.2rem)] leading-tight text-[var(--deep)]">Scratch to Reveal Our Date</h2>
          <p className="mb-5 text-center text-lg italic text-[var(--ink)]/75">Rub the golden card with your finger…</p>
          <ScratchCard />
        </section>

        <Milestone label="You Are Invited" sub="two hearts, one beautiful promise" />

        {/* NAMES / INVITATION INTRO — no arch, no date repeated here */}
        <section className="reveal pop relative rounded-[30px] bg-white/70 px-5 py-8 text-center shadow-xl shadow-pink-200/50 backdrop-blur-sm">
          <Sparkles n={9} />
          <PetalCluster className="left-1 top-1" />
          <PetalCluster className="right-1 top-1" flip />
          <div className="sway mx-auto flex w-fit items-start gap-2" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="garland-dot" style={{ transform: `translateY(${Math.abs(i - 2) * -5 + 8}px)` }} />
            ))}
          </div>
          <p className="mt-3 text-[13px] font-bold uppercase tracking-[0.34em] text-[var(--gold)]">Wedding Invitation</p>
          <h1 className="font-script mt-2 text-[clamp(3.4rem,15vw,5.6rem)] leading-[1.05] text-[var(--deep)]">
            Deep <span className="gold-text">&amp;</span> Heena
          </h1>
          <div className="mt-4"><FloralDivider /></div>
          <p className="mx-auto mt-4 max-w-sm text-[19px] italic leading-snug text-[var(--ink)]/80">
            Two hearts, one beautiful promise, and a celebration with the people we love.
          </p>
          <p className="mt-2 animate-bounce text-2xl" aria-hidden>⌄</p>
          <p className="text-[13px] font-bold uppercase tracking-[0.28em] text-[var(--rose)]">Scroll — the celebration is waiting</p>
        </section>

        <Milestone label="Counting Down" sub="every second, closer to our day" />

        {/* COUNTDOWN */}
        <section className="reveal right relative rounded-[30px] bg-white/70 px-4 py-7 text-center shadow-xl shadow-pink-200/50 backdrop-blur-sm sm:px-7">
          <Sparkles n={6} />
          <PetalCluster className="left-1 top-1" />
          <PetalCluster className="right-1 top-1" flip />
          <h2 className="font-script relative text-[clamp(2.3rem,10vw,3.2rem)] leading-tight text-[var(--deep)]">Until We Celebrate</h2>
          <div className="mx-auto mt-5 grid max-w-md grid-cols-4 gap-2 sm:gap-3" style={{ perspective: 600 }}>
            {countdown.map((u) => (
              <div key={u.l} className="rounded-2xl border border-[#ecc9a0] bg-gradient-to-b from-white to-[#fdeef2] px-1 py-3 shadow-md shadow-pink-100">
                <span key={u.v} className="flip-num gold-text block text-[clamp(1.7rem,8vw,2.6rem)] font-bold leading-none tabular-nums">
                  {String(u.v).padStart(2, "0")}
                </span>
                <span className="mt-1 block text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--rose)]">{u.l}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 flex items-center justify-center gap-2 text-lg italic text-[var(--ink)]/80">
            <CalendarHeart size={19} className="text-[var(--rose)]" /> Sunday, 24 January 2027
          </p>
          <div className="mt-5"><FloralDivider /></div>
        </section>

        <Milestone label="The Celebration" sub="six moments of our happiest day" />

        {/* SCHEDULE */}
        <section className="reveal relative rounded-[30px] bg-white/70 px-3 py-7 shadow-xl shadow-pink-200/50 backdrop-blur-sm sm:px-6">
          <Sparkles n={5} />
          <h2 className="font-script text-center text-[clamp(2.3rem,10vw,3.2rem)] leading-tight text-[var(--deep)]">The Day&apos;s Celebration</h2>
          <p className="mb-5 text-center text-lg italic text-[var(--ink)]/75">Tap a card to flip it over</p>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {SCHEDULE.map((s, i) => (
              <button key={s.gu} type="button" onClick={() => setFlipped(flipped === i ? null : i)}
                aria-label={`${s.en} at ${s.time} ${s.ampm} — tap to flip`}
                className="flip-scene reveal pop h-40 w-full text-left transition active:scale-[0.97] sm:h-44"
                style={{ transitionDelay: `${i * 110}ms` }}>
                <span className={`flip-inner block ${flipped === i ? "flipped" : ""}`}>
                  <span className="flip-face flex flex-col items-center justify-center gap-1 overflow-hidden rounded-[22px] border border-[#ecc9a0] bg-gradient-to-br from-white via-[#fff6ec] to-[#fde3ec] px-2 py-3 text-center shadow-md shadow-pink-100">
                    <s.Icon size={27} strokeWidth={1.7} className="text-[var(--rose)]" aria-hidden />
                    <span lang="gu" className="w-full text-[clamp(1.02rem,4.6vw,1.3rem)] font-bold leading-tight text-[var(--deep)] [overflow-wrap:anywhere]">{s.gu}</span>
                    <span className="shimmer text-[clamp(1.25rem,5.5vw,1.6rem)] font-bold leading-none tabular-nums">{s.time} <span className="text-[0.65em]">{s.ampm}</span></span>
                    <span className="absolute right-2.5 top-2 text-[11px] font-bold text-[var(--gold)]">0{i + 1}</span>
                  </span>
                  <span className="flip-face flip-back flex flex-col items-center justify-center gap-1.5 overflow-hidden rounded-[22px] bg-gradient-to-br from-[#d96c8a] to-[#a84368] px-2 py-3 text-center text-white shadow-md shadow-pink-300">
                    <Heart size={20} className="fill-[#ffd9e4] text-[#ffd9e4]" />
                    <span className="w-full text-[clamp(1rem,4.4vw,1.25rem)] font-bold italic leading-tight [overflow-wrap:anywhere]">{s.en}</span>
                    <span className="text-base opacity-90 tabular-nums">{s.time} {s.ampm} · Moment 0{i + 1} of 6</span>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <Milestone label="The Venue" sub="where our celebration begins" />

        {/* VENUE */}
        <section className="reveal left relative overflow-hidden rounded-[30px] bg-white/75 px-5 py-8 text-center shadow-xl shadow-pink-200/50 backdrop-blur-sm">
          <Sparkles n={7} />
          <PetalCluster className="left-1 top-1" />
          <PetalCluster className="right-1 top-1" flip />
          <span className="pulse-ring relative mx-auto grid h-14 w-14 place-items-center rounded-full bg-[var(--rose)] text-white shadow-lg shadow-pink-300">
            <MapPin size={26} />
          </span>
          <h2 className="font-script mt-3 text-[clamp(2.3rem,10vw,3.2rem)] leading-tight text-[var(--deep)]">Where We Meet</h2>
          <p lang="gu" className="mx-auto mt-2 max-w-md text-[clamp(1.2rem,5.4vw,1.55rem)] font-bold leading-relaxed text-[var(--ink)] [overflow-wrap:anywhere]">{VENUE}</p>
          <div className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
            <a href={MAPS} target="_blank" rel="noopener"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d96c8a] to-[#b44a6e] px-5 py-3.5 text-lg font-bold text-white shadow-lg shadow-pink-300 transition active:scale-95">
              <Navigation size={19} /> Open in Maps
            </a>
            <a href="tel:+919898817701"
              className="flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-[var(--gold)] bg-white px-5 py-3.5 text-lg font-bold text-[var(--deep)] shadow-md shadow-amber-100 transition active:scale-95">
              <Phone size={19} /> Call Us
            </a>
          </div>
          <p className="mt-3 text-base italic text-[var(--ink)]/70">+91 98988 17701</p>
        </section>

        {/* SAVE THE DATE — built natively into the page itself, edge to edge,
            no card, no frame: the page is the design. Only the couple on the
            scooter is borrowed from the artwork, cropped to its bottom and
            faded into the blush background. */}
        <div className="relative left-1/2 w-screen -translate-x-1/2">
          <section className="reveal relative flex min-h-[100svh] flex-col overflow-hidden text-center"
            style={{ background: "linear-gradient(180deg,#fdeef2 0%,#fff9f2 34%,#fdf1f3 62%,#fdeef2 100%)" }}>
            <Sparkles n={8} />
            {/* subtle petals tucked into the corners, clear of the words */}
            <span className="absolute left-0 top-0 origin-top-left scale-[0.62] opacity-60" aria-hidden>
              <PetalCluster className="left-1 top-1" />
            </span>
            <span className="absolute right-0 top-0 origin-top-right scale-[0.62] opacity-60" aria-hidden>
              <PetalCluster className="right-1 top-1" flip />
            </span>

            <div className="relative z-10 mx-auto w-full max-w-xl px-5 pt-16 sm:pt-20">
              <div className="flex items-center justify-center gap-3 text-[var(--gold)]" aria-hidden>
                <span className="text-sm">✦</span>
                <Heart size={15} className="heartbeat fill-[var(--rose)] text-[var(--rose)]" />
                <span className="text-sm">✦</span>
              </div>
              <h2 className="mt-4 indent-[0.34em] text-[clamp(1.55rem,7vw,2.4rem)] font-semibold uppercase leading-none tracking-[0.34em] text-[#8e2f4b]">
                Save <span className="text-[0.62em] tracking-[0.3em]">the</span> Date
              </h2>
              <div className="mx-auto mt-4 flex max-w-xs items-center gap-3" aria-hidden>
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--gold)]" />
                <span className="text-xs text-[var(--gold)]">✦</span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--gold)]" />
              </div>
              <p className="font-script mt-3 text-[clamp(3.9rem,16vw,6.2rem)] leading-[1.05] text-[#7e2440]">
                Deep <span className="gold-text text-[0.72em]">&amp;</span> Heena
              </p>
              <div className="mx-auto mt-2 flex max-w-md items-center gap-4">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--gold)]/80" aria-hidden />
                <p className="text-[clamp(1.25rem,5.6vw,1.8rem)] font-semibold uppercase tracking-[0.24em] text-[#8e2f4b] tabular-nums">
                  24 January 2027
                </p>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--gold)]/80" aria-hidden />
              </div>

              {/* native January 2027 calendar — open on the page, hairlines only */}
              <div className="mx-auto mt-9 w-full max-w-[384px]">
                <p className="font-script text-[clamp(2.1rem,9vw,2.7rem)] leading-none text-[#8e2f4b]">January 2027</p>
                <div className="mt-4 grid grid-cols-7 border-y border-[var(--gold)]/45 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink)]/70 sm:text-xs">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <span key={d}>{d}</span>)}
                </div>
                <div className="grid grid-cols-7 pt-1.5 text-[clamp(1.05rem,4.6vw,1.3rem)] tabular-nums">
                  {Array.from({ length: 5 }, (_, i) => <span key={`blank-${i}`} className="h-11" aria-hidden />)}
                  {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                    <span key={day} className={`relative grid h-11 place-items-center ${day % 7 === 3 ? "text-[var(--rose)]" : "text-[var(--ink)]"}`}>
                      {day === 24 && (
                        <Heart size={44} strokeWidth={1.6} aria-hidden
                          className="heartbeat absolute fill-[#f7c8d4]/45 text-[#a4133c]" />
                      )}
                      <span className={`relative ${day === 24 ? "font-bold text-[#a4133c]" : ""}`}>{day}</span>
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-5 flex items-center justify-center gap-2.5">
                <Heart size={17} className="heartbeat fill-[var(--rose)] text-[var(--rose)]" aria-hidden />
                <span className="font-script text-[clamp(2rem,8.5vw,2.6rem)] leading-none text-[#8e2f4b]">Sunday</span>
                <Heart size={17} className="heartbeat fill-[var(--rose)] text-[var(--rose)]" aria-hidden />
              </p>
            </div>

            {/* couple on the scooter: bottom crop only, edge to edge, faded
                into the page at the top and bottom — no frame around it */}
            <div className="relative mt-8 aspect-[3/2] w-full shrink-0 overflow-hidden">
              <img src={saveDateUrl} draggable={false}
                alt="Deep and Heena smiling together on a blush pink scooter among roses and petals"
                className="absolute inset-0 h-full w-full select-none object-cover object-bottom" />
              <span className="pointer-events-none absolute inset-x-0 top-0 h-[38%]" aria-hidden
                style={{ background: "linear-gradient(180deg,#fdf1f3 0%,rgba(253,241,243,.55) 45%,rgba(253,241,243,0) 100%)" }} />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[16%]" aria-hidden
                style={{ background: "linear-gradient(0deg,#fde7ee 0%,rgba(253,231,238,0) 100%)" }} />
            </div>
          </section>
        </div>

        <Milestone label="With Love" sub="forever begins here" />

        {/* FINALE */}
        <section className="reveal pop relative overflow-hidden rounded-[34px] bg-gradient-to-b from-white/85 to-[#fde3ec]/90 px-5 py-9 text-center shadow-2xl shadow-pink-300/50 backdrop-blur-sm">
          <Sparkles n={9} />
          <PetalCluster className="left-1 top-1" />
          <PetalCluster className="right-1 top-1" flip />
          <div className="sway mx-auto flex w-fit items-start gap-2" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="garland-dot" style={{ transform: `translateY(${Math.abs(i - 2) * -5 + 8}px)` }} />
            ))}
          </div>
          <figure className="gold-frame relative mx-auto mt-6 w-full max-w-[440px] overflow-hidden rounded-b-[28px] rounded-t-[999px] bg-[#fdeef2]">
            <img src={finaleUrl} draggable={false}
              alt="Deep and Heena forehead to forehead, smiling with eyes closed"
              className="finale-zoom block h-auto w-full select-none" />
            <span className="card-shine" aria-hidden />
            <span className="pointer-events-none absolute inset-2 rounded-b-[22px] rounded-t-[999px] border border-[var(--gold2)]/70" aria-hidden />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#8e3a56]/55 to-transparent" aria-hidden />
            <figcaption className="absolute inset-x-0 bottom-4 px-4">
              <span className="font-script block text-[clamp(2.2rem,10vw,3.2rem)] leading-none text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">Deep &amp; Heena</span>
              <span className="mt-1 block text-base font-bold tracking-[0.18em] text-[#ffe9f0] tabular-nums">24 · 01 · 2027</span>
            </figcaption>
          </figure>
          <div className="mt-6"><FloralDivider /></div>
          <h2 className="font-script mt-4 text-[clamp(2.7rem,12vw,4rem)] leading-tight text-[var(--deep)]">Thank You!</h2>
          <p className="mx-auto max-w-sm text-[20px] italic leading-snug text-[var(--ink)]/85">
            With love,<br />see you there on 24 January 2027.
          </p>
          <p className="font-script mt-5 text-4xl text-[var(--deep)]">Deep <span className="gold-text">&amp;</span> Heena</p>
        </section>
      </main>

      {/* the one and only track: the attached instrumental, looping softly */}
      <audio ref={audioRef} src={musicUrl} loop preload="auto" aria-label="Kehne Ko Jashn Bahara Hai instrumental"
        onPlay={() => setMusicOn(true)} onPause={() => setMusicOn(false)} />

      {/* single floating music button — one song only */}
      {doorsGone && (
        <button type="button" onClick={toggleMusic}
          aria-label={musicOn ? "Pause music" : "Play music"}
          className={`fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full text-white shadow-xl transition active:scale-90 ${musicOn ? "bg-gradient-to-r from-[#d96c8a] to-[#a84368] shadow-pink-400/60" : "bg-[#8e3a56]/90 shadow-pink-300/50"}`}>
          {musicOn ? (
            <span className="flex h-5 items-end gap-[3px]" aria-hidden>
              {[0, 1, 2].map((i) => (
                <span key={i} className="eq-bar w-[3.5px] rounded bg-white" style={{ height: 18, animationDelay: `${i * 0.16}s` }} />
              ))}
            </span>
          ) : (
            <Music size={22} aria-hidden />
          )}
        </button>
      )}

      {/* hearts floating up wherever the travelling heart was tapped */}
      {bursts.map((b) => (
        <span key={b.id} className="pointer-events-none fixed z-50" style={{ left: b.x, top: b.y }} aria-hidden>
          {Array.from({ length: 10 }, (_, i) => {
            const ang = (i / 10) * Math.PI * 2 + (b.id % 3) * 0.4;
            const dist = 55 + (i % 4) * 26;
            return (
              <Heart key={i} size={12 + (i % 3) * 5} className="burst-heart"
                style={{
                  "--dx": `${Math.cos(ang) * dist}px`,
                  "--dy": `${Math.sin(ang) * dist - 70}px`,
                  "--rot": `${((i % 5) - 2) * 24}deg`,
                  "--dur": `${1.05 + (i % 4) * 0.12}s`,
                  color: i % 2 ? "var(--gold)" : "var(--rose)",
                  fill: i % 2 ? "var(--gold2)" : "var(--rose)",
                } as CSSProperties} />
            );
          })}
        </span>
      ))}

      {/* entry — the couple beneath their floral arch, full screen,
          slow zoom and sparkles; no curtains, no doors */}
      {!doorsGone && (
        <div className="fixed inset-0 z-[60] overflow-y-auto pt-[max(0rem,var(--safe-area-inset-top))]"
          style={{ background: "linear-gradient(180deg,#fdeef2 0%,#fbdce6 55%,#fff6ec 100%)" }}>
          <div className={`intro-center relative flex min-h-full w-full flex-col justify-between overflow-hidden text-center ${entered ? "gone" : ""}`}>
              <img src={palaceUrl} draggable={false}
                alt="Deep and Heena in blush festive outfits standing beneath a grand blush floral palace arch"
                className="palace-zoom absolute inset-0 h-full w-full select-none object-cover object-[50%_26%]" />
              <span className="intro-veil" aria-hidden />
              {/* ivory veils so the words stay readable without covering their faces */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[34%]" aria-hidden
                style={{ background: "linear-gradient(180deg,rgba(255,249,242,.94) 0%,rgba(255,249,242,.72) 42%,rgba(255,249,242,0) 100%)" }} />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%]" aria-hidden
                style={{ background: "linear-gradient(0deg,rgba(255,249,242,.96) 0%,rgba(255,244,238,.82) 38%,rgba(255,244,238,0) 100%)" }} />
              <Sparkles n={9} />
              <div className="relative z-10 mx-auto w-full max-w-xl px-5 pt-9">
              <PetalCluster className="-left-1 -top-1" />
              <PetalCluster className="-right-1 -top-1" flip />
              <p className="entry-rise relative text-[11px] font-bold uppercase tracking-[0.36em] text-[var(--gold)] sm:text-[12px]">✦ A love story written in the stars ✦</p>
              <p className="entry-rise entry-d1 font-script relative mt-2 text-[clamp(3.4rem,15vw,4.9rem)] leading-[0.95] text-[var(--deep)] drop-shadow-[0_3px_22px_rgba(255,249,242,0.9)]">
                Deep <span className="gold-text">&amp;</span> Heena
              </p>
              </div>
              <div className="relative z-10 mx-auto w-full max-w-xl px-5 pb-10 pt-16">
              <div className="entry-rise entry-d2 relative"><FloralDivider /></div>
              <p className="entry-rise entry-d3 relative mt-4 text-[clamp(1.4rem,5.8vw,1.8rem)] font-semibold italic leading-snug text-[var(--deep)]">
                Two hearts, one beautiful beginning…
              </p>
              <p className="entry-rise entry-d4 relative mt-1 text-[clamp(1.08rem,4.6vw,1.28rem)] italic leading-snug text-[var(--ink)]/80">
                And we want you to be part of our forever
              </p>
              <button type="button" onClick={enter}
                className="entry-rise entry-d6 pulse-ring relative mx-auto mt-6 flex w-full max-w-md items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#d96c8a] via-[#c14f74] to-[#a84368] px-6 py-4 text-[clamp(1.15rem,5vw,1.35rem)] font-bold text-white shadow-xl shadow-pink-400/50 transition active:scale-95">
                <span className="entry-btn-shine" aria-hidden />
                <SparkleIcon size={20} className="relative shrink-0" /> Tap to Begin Our Celebration <Flower2 size={20} className="relative shrink-0" />
              </button>
              </div>
          </div>
        </div>
      )}
    </div>
  );
}
