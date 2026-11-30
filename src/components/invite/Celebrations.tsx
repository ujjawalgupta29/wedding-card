"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { invite, type Fn } from "@/lib/invite-config";
import { Art } from "./Reveal";

const heading = "font-heading uppercase";
const size = "w-[min(100vw,460px,calc(100svh*9/16))]";

type Layout = { art: string[]; box: string; photo?: boolean };
const layouts: Record<string, Layout> = {
  mehndi: { art: ["/art/mehndi.webp"], box: "left-0 top-[28%] w-[62%]" },
  sangeet: { art: ["/art/sangeet.webp"], box: "left-[38%] top-[13%] w-[60%]" },
  haldi: { art: ["/art/haldi.webp"], box: "left-0 top-[21%] w-[62%]" },
  baraat: { art: ["/art/vivah.webp"], box: "left-[32%] top-[14%] w-[66%]" },
  dinner: { art: ["/art/rsvp-top.webp", "/art/rsvp-bottom.webp"], box: "left-0 top-[28%] w-full" },
  phere: { art: ["/art/venue-top.webp"], box: "left-0 top-[13%] w-[78%]", photo: true },
};

function FnCard({ fn, animate = true }: { fn: Fn; animate?: boolean }) {
  const l = layouts[fn.key] ?? layouts.dinner;
  const [day, ...rest] = fn.date.split(", ");
  return (
    <div className="@container relative aspect-[9/16] w-full overflow-hidden bg-paper text-ink">
      {l.art.map((a, i) => <Art key={a} src={a} kind={animate ? (i ? "rise" : "grow") : undefined} origin={i ? "bottom" : "top"} />)}
      <div className={`absolute flex flex-col items-center px-[4cqw] text-center ${l.box}`}>
        <p className="text-[3.4cqw] uppercase tracking-[0.25em] text-gold">{day}</p>
        <p className="text-[3.2cqw] uppercase tracking-[0.2em] text-gold">{rest.join(", ")}</p>
        {fn.tagline && <p className="mt-[3cqw] text-[3.8cqw] italic">({fn.tagline})</p>}
        <p className={`${heading} mt-[3cqw] text-[8cqw] leading-[1.05]`}>{fn.name}</p>
        <p className="mt-[4cqw] text-[4.6cqw]">{fn.time}</p>
      </div>
      {l.photo && (
        <div className="absolute inset-x-[12%] bottom-[8%] overflow-hidden rounded-t-full border border-gold/50 shadow-md" style={{ height: "46%" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={invite.resortPhoto} alt={invite.venueName} className="size-full object-cover" />
        </div>
      )}
    </div>
  );
}

function ThemePill({ fn }: { fn: Fn }) {
  if (!fn.dress?.length) return null;
  return (
    <div className="mx-auto mt-3 flex w-fit flex-col items-center gap-1 rounded-2xl border border-gold/50 bg-paper px-4 py-2 text-ink">
      <span className="text-[11px] uppercase tracking-[0.25em] text-gold">Dress code</span>
      <span className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[14px]">
        {fn.dress.map((d, i) => (
          <span key={d.text} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden className="mr-1.5 text-gold">·</span>}
            <span className="flex -space-x-1">{d.colours.map((c) => <i key={c} className="block size-3.5 rounded-full border border-black/15" style={{ background: c }} />)}</span>
            {d.text}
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
    <section className="flex min-h-svh flex-col items-center justify-center bg-paper py-8">
      <p className="text-[12px] uppercase tracking-[0.35em] text-gold">Save the dates</p>
      <h2 className={`${heading} mb-1 text-3xl`}>The celebrations</h2>
      <p className="mb-1 text-[15px]">All at {invite.venueShort}</p>
      <p className="mb-5 text-sm italic text-ink/70">Swipe sideways, tap a card to open it</p>
      <div className="relative w-full max-w-[460px]">
        <div ref={ref} onScroll={onScroll} className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto px-[16vw] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-[90px]">
          {fns.map((fn, i) => (
            <div key={fn.key} className="w-[68vw] max-w-[280px] shrink-0 snap-center">
              <button type="button" onClick={() => setOpenFn(fn)} aria-label={`Open ${fn.name}`} className={`block w-full overflow-hidden rounded-md shadow-lg ring-1 ring-gold/30 transition-transform ${i === active ? "scale-100" : "scale-95 opacity-80"}`}>
                <FnCard fn={fn} animate={false} />
              </button>
              <ThemePill fn={fn} />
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
            <div onClick={(e) => e.stopPropagation()}><ThemePill fn={openFn} /></div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
