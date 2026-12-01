import { cn } from "@/lib/utils";

// One 9:16 "printed card" that fits the phone screen. Children size text in cqw so it scales with the card.
export function Card({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className="flex min-h-svh w-full items-center justify-center">
      <div
        className={cn("@container relative aspect-[9/16] w-[min(100vw,460px,calc(100svh*9/16))] overflow-hidden bg-paper text-ink shadow-[0_0_40px_rgba(90,70,30,0.15)]", className)}
      >
        {children}
      </div>
    </section>
  );
}

export function EmptyFrame({ label }: { label: string }) {
  return <div className="flex size-full items-center justify-center border border-dashed border-gold/60 p-2 text-center text-[3.5cqw] text-gold">{label}</div>;
}
