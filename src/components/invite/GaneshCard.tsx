"use client";
import { motion } from "framer-motion";
import { invite } from "@/lib/invite-config";
import { Card } from "./Card";

const brown = "#6b3f2a";

export function GaneshCard() {
  let i = 0;
  return (
    <Card>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/art/ganesh-bg.jpg" alt="Shri Ganesh" className="absolute inset-0 size-full object-fill" draggable={false} />
      <motion.p
        className="font-deva absolute inset-x-0 top-[9.5%] text-center text-[7cqw]"
        style={{ color: brown }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      >
        {invite.shlokaTitle}
      </motion.p>
      <div className="font-deva absolute inset-x-0 top-[16%] flex flex-col items-center gap-[1cqw] text-[4.6cqw] leading-snug" style={{ color: brown }}>
        {invite.shloka.map((line) => (
          <p key={line} className="px-[6cqw] text-center">
            {line.split(" ").map((w, wi) => (
              <motion.span
                key={wi}
                className="inline-block"
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 1 + 0.28 * i++ }}
              >
                {w}&nbsp;
              </motion.span>
            ))}
          </p>
        ))}
      </div>
    </Card>
  );
}
