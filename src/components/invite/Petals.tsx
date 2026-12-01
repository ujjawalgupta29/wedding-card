"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type P = { id: number; x: number; size: number; delay: number; dur: number; startY: number; sway: number; rot: number; hue: number; lotus: boolean };

function make(): P[] {
  return Array.from({ length: 46 }, (_, id) => ({
    id,
    x: Math.random() * 100,
    size: 12 + Math.random() * 16,
    delay: Math.random() * 1.8,
    dur: 5 + Math.random() * 2,
    startY: id < 14 ? Math.random() * 40 : -10, // some already on screen at the tap
    sway: (Math.random() - 0.5) * 120,
    rot: 180 + Math.random() * 360,
    hue: Math.random(),
    lotus: id % 4 === 0,
  }));
}

// Rose and lotus petals falling for about 7 seconds from the moment of the tap.
export function Petals() {
  const [petals] = useState(make);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 9500);
    return () => clearTimeout(t);
  }, []);
  if (done) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden>
      {petals.map((p) => (
        <motion.span
          key={p.id}
          className="absolute block"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size * 1.3,
            borderRadius: "70% 0 70% 0",
            background: p.lotus
              ? "linear-gradient(135deg,#fde2ee,#f3a6c4)"
              : `linear-gradient(135deg,hsl(${345 + p.hue * 10} 70% ${62 + p.hue * 12}%),hsl(350 65% 38%))`,
            boxShadow: "0 1px 2px rgba(0,0,0,.15)",
          }}
          initial={{ y: `${p.startY}vh`, x: 0, rotate: 0, opacity: 0 }}
          animate={{ y: "112vh", x: p.sway, rotate: p.rot, opacity: [0, 1, 1, 0.9] }}
          transition={{ duration: p.dur, delay: p.delay, ease: "linear", opacity: { duration: p.dur, times: [0, 0.05, 0.85, 1] } }}
        />
      ))}
    </div>
  );
}
