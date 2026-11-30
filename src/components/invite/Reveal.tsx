"use client";
import { motion } from "framer-motion";

const kinds = {
  drop: { initial: { opacity: 0, y: -80 }, animate: { opacity: 1, y: 0 } },
  rise: { initial: { opacity: 0, y: 80 }, animate: { opacity: 1, y: 0 } },
  grow: { initial: { opacity: 0, scale: 0.78 }, animate: { opacity: 1, scale: 1 } },
  fade: { initial: { opacity: 0 }, animate: { opacity: 1 } },
};
export type Kind = keyof typeof kinds;

export function Reveal({ kind = "fade", delay = 0, duration = 1.1, origin, className, children }: {
  kind?: Kind; delay?: number; duration?: number; origin?: string; className?: string; children: React.ReactNode;
}) {
  const k = kinds[kind];
  return (
    <motion.div
      className={className}
      style={origin ? { transformOrigin: origin } : undefined}
      initial={k.initial}
      whileInView={k.animate}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Full-card transparent art layer. `kind` animates it in when the card scrolls into view.
export function Art({ src, kind, origin, delay, className }: { src: string; kind?: Kind; origin?: string; delay?: number; className?: string }) {
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" draggable={false} className="size-full select-none object-fill" />
  );
  if (!kind) return <div className={`pointer-events-none absolute inset-0 ${className ?? ""}`}>{img}</div>;
  return (
    <Reveal kind={kind} origin={origin} delay={delay} className={`pointer-events-none absolute inset-0 ${className ?? ""}`}>
      {img}
    </Reveal>
  );
}
