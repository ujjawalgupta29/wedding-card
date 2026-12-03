"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { invite, type Fn } from "@/lib/invite-config";
import { Art } from "./Reveal";

const heading = "font-script";
const size = "w-[min(100vw,460px,calc(100svh*9/16))]";

type Layout = { art: string[]; box: string };
const layouts: Record<string, Layout> = {
  mehndi: { art: ["/art/mehndi.webp"], box: "left-0 top-[33%] w-[62%]" },
  sangeet: { art: ["/art/sangeet.webp"], box: "left-[38%] top-[28%] w-[60%]" },
  haldi: { art: ["/art/haldi.webp"], box: "left-0 top-[12%] w-[62%]" },
  baraat: { art: ["/art/vivah.webp"], box: "left-[32%] top-[30%] w-[66%]" },
  dinner: { art: ["/art/rsvp-top.webp", "/art/rsvp-bottom.webp"], box: "left-0 top-[30%] w-full" },
  phere: { art: ["/art/phere.webp"], box: "left-[26%] top-[40%] w-[70%]" },
};

// Great Vibes draws a lone capital "A" like a lowercase letter, so use a block capital for it.
function CardTitle({ text }: { text: string }) {
  if (!text.startsWith("A ")) return <>{text}</>;
  return <><span className="font-heading text-[0.8em]">A</span>{text.slice(1)}</>;
}

function FnCard({ fn, animate = true }: { fn: Fn; animate?: boolean }) {
  const l = layouts[fn.key] ?? layouts.dinner;
  const [day, ...rest] = fn.date.split(", ");
  return (
    <div className="@container relative aspect-[9/16] w-full overflow-hidden bg-paper text-ink">
      {l.art.map((a, i) => <Art key={a} src={a} kind={animate ? (i ? "rise" : "grow") : undefined} origin={i ? "bottom" : "top"} />)}
      <div className={`absolute flex flex-col items-center px-[4cqw] text-center ${l.box}`}>
        <p className="text-[3.4cqw] uppercase tracking-[0.25em] text-gold">{day}</p>
        <p className="text-[max(15px,3.2cqw)] uppercase tracking-[0.2em] text-gold">{rest.join(", ")}</p>
        <p className={`${heading} mt-[3cqw] text-[12cqw] leading-[1.05] first-letter:text-[1.3em]`}><CardTitle text={fn.tagline ?? fn.name} /></p>
        {fn.tagline && <p className="mt-[3cqw] text-[3.8cqw] italic">({fn.name})</p>}
        <p className="mt-[4cqw] text-[4.6cqw]">{fn.time}</p>
        <ThemePill fn={fn} />
      </div>
    </div>
  );
}

function ThemePill({ fn, className = "" }: { fn: Fn; className?: string }) {
  if (!fn.dress?.length) return null;
  return (
    <div className={`mt-[4cqw] ${className} flex w-fit max-w-full flex-col items-center gap-[0.5cqw] rounded-2xl border border-gold/50 bg-paper/80 px-[3cqw] py-[1.5cqw] text-ink`}>
      <span className="text-[2.4cqw] uppercase tracking-[0.25em] text-gold">Dress code</span>
      <span className="flex flex-col items-start gap-y-[1cqw] text-[3cqw]">
        {fn.dress.map((d) => (
          <span key={d.text} className="flex items-center gap-1.5">
            <span className="flex w-[8cqw] shrink-0 -space-x-1">{d.colours.map((c) => <i key={c} className="block size-[2.8cqw] rounded-full border border-black/15" style={{ background: c }} />)}</span>
            <span className="first-letter:uppercase">{d.text}</span>
          </span>
        ))}
      </span>
    </div>
  );
}

export function CelebrationsRow() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [openFn, setOpenFn] = useState<Fn | null>(null);
  const fns = invite.functions;

  const go = (i: number) => {
    const el = ref.current;
    const child = el?.children[Math.max(0, Math.min(fns.length - 1, i))] as HTMLElement | undefined;
    if (el && child) el.scrollTo({ left: child.offsetLeft - (el.clientWidth - child.clientWidth) / 2, behavior: "smooth" });
  };
  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0, bd = Infinity;
    Array.from(el.children).forEach((c, i) => {
      const e = c as HTMLElement;
      const d = Math.abs(e.offsetLeft + e.clientWidth / 2 - mid);
      if (d < bd) { bd = d; best = i; }
    });
    setActive(best);
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpenFn(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  return (
    <section className="flex min-h-svh flex-col items-center justify-center bg-paper px-4 py-8 text-center">
      <p className="text-[12px] uppercase tracking-[0.3em] text-gold">Save the dates</p>
      <h2 className={`${heading} mb-1 text-balance text-4xl sm:text-5xl`}>Join us for the celebrations</h2>
      <p className="mb-1 text-[15px]">Rituals, music and celebration</p>
      <p className="mb-5 text-sm italic text-ink/70">All at <strong className="font-bold text-ink">{invite.venueShort}</strong></p>
      <div className="relative w-full max-w-[460px]">
        <div ref={ref} onScroll={onScroll} className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto px-[16vw] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-[90px]">
          {fns.map((fn, i) => (
            <div key={fn.key} className="w-[68vw] max-w-[280px] shrink-0 snap-center">
              <button type="button" onClick={() => setOpenFn(fn)} aria-label={`Open ${fn.name}`} className={`block w-full overflow-hidden rounded-md shadow-lg ring-1 ring-gold/30 transition-transform ${i === active ? "scale-100" : "scale-95 opacity-80"}`}>
                <FnCard fn={fn} animate={false} />
              </button>
            </div>
          ))}
        </div>
        <button type="button" aria-label="Previous" onClick={() => go(active - 1)} className="absolute left-1 top-[40%] rounded-full bg-paper/90 p-1.5 shadow ring-1 ring-gold/40 disabled:opacity-30" disabled={active === 0}><ChevronLeft className="size-5" /></button>
        <button type="button" aria-label="Next" onClick={() => go(active + 1)} className="absolute right-1 top-[40%] rounded-full bg-paper/90 p-1.5 shadow ring-1 ring-gold/40 disabled:opacity-30" disabled={active === fns.length - 1}><ChevronRight className="size-5" /></button>
      </div>
      <div className="mt-4 flex gap-2">
        {fns.map((fn, i) => <button key={fn.key} type="button" aria-label={`Go to ${fn.name}`} onClick={() => go(i)} className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-gold" : "w-2 bg-gold/35"}`} />)}
      </div>

      <AnimatePresence>
        {openFn && (
          <motion.div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#2b2615]/90" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpenFn(null)}>
            <button type="button" aria-label="Close" className="absolute right-4 top-4 rounded-full bg-paper p-2" onClick={() => setOpenFn(null)}><X className="size-5" /></button>
            <motion.div className={`${size} max-h-[calc(100svh-70px)] overflow-hidden`} initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()}>
              <FnCard fn={openFn} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
