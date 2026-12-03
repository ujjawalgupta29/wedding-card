"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { invite } from "@/lib/invite-config";
import { Card } from "./Card";
import { Art } from "./Reveal";
import { Petals } from "./Petals";

const heading = "font-script";

// Logo art lives in /public/art/monogram (us-1 … us-6); pick one via invite.monogramLogo.
// The logos have transparent backgrounds, so they sit directly on the scroll paper.
export function Monogram({ width = "27cqw" }: { width?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={invite.monogramLogo}
      alt={`${invite.groom} & ${invite.bride} monogram`}
      draggable={false}
      className="h-auto select-none"
      style={{ width }}
    />
  );
}

function calendarUrl() {
  const c = invite.calendar;
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: c.title,
    dates: `${c.start}/${c.end}`,
    ctz: "Asia/Kolkata",
    details: `Wedding of ${invite.groom} & ${invite.bride}`,
    location: invite.venueShort,
  });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}

export function ScrollCard() {
  const [open, setOpen] = useState(false);
  const [burst, setBurst] = useState(0);
  const rod = "h-[4.5cqw] rounded-full bg-gradient-to-b from-[#c79a52] via-[#8a5a24] to-[#5b3a15] shadow-md";

  return (
    <Card>
      <Art src="/art/corner-top.webp" kind="drop" origin="top left" />
      <Art src="/art/corner-bottom.webp" kind="rise" origin="bottom right" />
      {burst > 0 && <Petals key={burst} />}

      <div className="absolute inset-x-0 top-[17%] flex flex-col items-center">
        <div className={`${rod} w-[78cqw]`} />
        <motion.div
          role="button"
          tabIndex={0}
          aria-label={open ? "Wedding invitation" : "Tap the scroll to open"}
          onClick={() => { if (!open) { setOpen(true); setBurst((b) => b + 1); } }}
          onKeyDown={(e) => { if (!open && (e.key === "Enter" || e.key === " ")) { setOpen(true); setBurst((b) => b + 1); } }}
          className="w-[68cqw] cursor-pointer overflow-hidden border-x border-[#e6dcc0] bg-[#fdfaf0] shadow-[0_6px_14px_rgba(80,60,20,0.18)]"
          initial={false}
          animate={{ height: open ? "118cqw" : "30cqw" }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col items-center px-[4cqw] pb-[6cqw] pt-[2.5cqw] text-center">
            <Monogram />
            <motion.div initial={false} animate={{ opacity: open ? 1 : 0 }} transition={{ duration: 0.9, delay: open ? 0.7 : 0 }} className="flex flex-col items-center">
              <p className="mt-[3cqw] text-[max(12px,2.6cqw)] uppercase tracking-[0.3em] text-gold">Wedding Invitation</p>
              <p className={`${heading} text-gold-foil mt-[1.5cqw] px-[3cqw] pb-[1cqw] pt-[1cqw] text-[14cqw] leading-[1.2]`}>{invite.groom}</p>
              <p className="my-[1.5cqw] text-[max(11px,2.4cqw)] uppercase tracking-[0.3em] text-gold">and</p>
              <p className={`${heading} text-gold-foil px-[3cqw] pb-[1cqw] pt-[1cqw] text-[14cqw] leading-[1.2]`}>{invite.bride}</p>
              <a
                href={calendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="mt-[3cqw] inline-flex items-center gap-[1.5cqw] rounded-full border border-gold/50 bg-[#f1e7cf] px-[4cqw] py-[1.4cqw] text-[3.4cqw] font-semibold"
              >
                <CalendarDays className="size-[3.6cqw] text-gold" />
                {invite.dateLabel}
              </a>
              <p className="mt-[1cqw] text-[max(11px,2.3cqw)] italic text-gold">Tap the date to add it to your calendar</p>
              <p className="mt-[2.5cqw] text-[3.6cqw]">{invite.venueShort}</p>
            </motion.div>
          </div>
        </motion.div>
        <div className={`${rod} w-[78cqw]`} />
        <AnimatePresence>
          {!open && (
            <motion.p exit={{ opacity: 0 }} className="mt-[5cqw] flex flex-col items-center gap-[2cqw] text-[3.4cqw] italic text-gold">
              <motion.span animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1.6 }} className="block size-[2cqw] rounded-full bg-gold" />
              Tap the scroll to open
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </Card>
  );
}
