"use client";
import { useRef, useState } from "react";
import { Camera, MapPin, Phone, Send, X } from "lucide-react";
import { invite } from "@/lib/invite-config";
import { Card } from "./Card";
import { Art, Reveal } from "./Reveal";

const h = "font-script";
const hc = "font-heading uppercase";
const Eyebrow = ({ children }: { children: React.ReactNode }) => <p className="text-[max(14px,3cqw)] uppercase tracking-[0.3em] text-gold">{children}</p>;
const pill = "inline-flex items-center gap-[1.8cqw] rounded-full border border-gold bg-[#f1e7cf] px-[5cqw] py-[2cqw] text-[3.8cqw]";

export function BlessingsCard() {
  if (!invite.grandparents.length) return null;
  return (
    <Card>
      <Art src="/art/bells.webp" kind="drop" origin="top" />
      <Art src="/art/lotus.webp" kind="rise" origin="bottom" />
      <div className="absolute inset-x-0 top-[30%] flex flex-col items-center gap-[2cqw] text-center">
        <p className="text-[3.6cqw] italic">With the blessings of</p>
        {invite.grandparents.map((g) => <p key={g} className={`${h} text-[9cqw]`}>{g}</p>)}
      </div>
    </Card>
  );
}

// "S/o Mrs. Suman & Dr. Arun Gupta" -> relation stays regular, parents' names go bold.
function Parents({ text }: { text: string }) {
  const [rel, ...names] = text.split(" ");
  return <>{rel} <strong className="font-bold">{names.join(" ")}</strong></>;
}

export function FamiliesCard() {
  const f = invite.families;
  return (
    <Card>
      <Art src="/art/families-top.webp" kind="drop" origin="top left" />
      <Art src="/art/families-bottom.webp" kind="rise" origin="bottom right" />
      <Reveal kind="rise" className="absolute inset-x-0 top-[27%] flex flex-col items-center px-[8cqw] text-center">
        <p className="text-[3.6cqw] italic">With the blessings of our families</p>
        <p className="mb-[4cqw] mt-[1cqw] text-[3.6cqw] italic">we joyfully invite you to the wedding of</p>
        <p className={`font-names text-gold-foil px-[3cqw] pb-[2cqw] pt-[1cqw] text-[15cqw] leading-[1.2]`}>{f.groom}</p>
        <p className="mt-[1.5cqw] text-[3.4cqw] italic"><Parents text={f.groomParents} /></p>
        <p className="my-[3cqw] text-[max(13px,2.8cqw)] uppercase tracking-[0.3em] text-gold">with</p>
        <p className={`font-names text-gold-foil px-[3cqw] pb-[2cqw] pt-[1cqw] text-[15cqw] leading-[1.2]`}>{f.bride}</p>
        <p className="mt-[1.5cqw] text-[3.4cqw] italic"><Parents text={f.brideParents} /></p>
        <p className="mt-[5cqw] text-[3.8cqw]">{f.dateLine}</p>
      </Reveal>
    </Card>
  );
}

export function PreWeddingRow() {
  const photos = invite.preWeddingPhotos;
  if (!photos.length) return null; // shown only once photos are added in invite-config
  return (
    <section className="flex min-h-svh flex-col items-center justify-center bg-paper py-8">
      <p className="text-[12px] uppercase tracking-[0.3em] text-gold">{invite.groom} &amp; {invite.bride}</p>
      <h2 className={`${h} mb-1 text-5xl`}>Pre-wedding shoot</h2>
      <p className="mb-5 text-sm italic text-ink/70">Swipe sideways to see more</p>
      <div className="w-full max-w-[460px]">
        <div className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto px-[16vw] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-[90px]">
          {photos.map((p, i) => (
            <Reveal key={p} kind="rise" delay={i * 0.15} className="aspect-[2/3] w-[68vw] max-w-[280px] shrink-0 snap-center overflow-hidden rounded-md bg-[#efe6cf] p-[6px] shadow-lg ring-1 ring-gold/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p} alt={`${invite.groom} and ${invite.bride}, pre-wedding photo ${i + 1}`} loading="lazy" className="size-full rounded-[3px] object-cover" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WishesCard() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const send = () => {
    const text = `${msg.trim()}\n\n- ${name.trim()}`;
    window.open(`https://wa.me/${invite.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };
  const ok = name.trim() && msg.trim();
  return (
    <Card>
      <Art src="/art/corner-top.webp" kind="drop" origin="top left" />
      <Reveal kind="rise" className="absolute inset-x-0 top-[28%] flex flex-col items-center gap-[3cqw] px-[9cqw] text-center">
        <h2 className={`font-names text-[12cqw]`}>Send your wishes</h2>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full rounded-md border border-gold/40 bg-white/60 px-[3cqw] py-[2.4cqw] text-[4cqw] outline-none focus:border-gold" />
        <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={4} placeholder="Write a message for the couple" className="w-full resize-none rounded-md border border-gold/40 bg-white/60 px-[3cqw] py-[2.4cqw] text-[4cqw] outline-none focus:border-gold" />
        <button type="button" disabled={!ok} onClick={send} className={`${pill} disabled:opacity-50`}><Send className="size-[3.8cqw]" />Send wishes on WhatsApp</button>
      </Reveal>
    </Card>
  );
}

type Pic = { id: number; file: File; url: string };

// Guests pick photos, then share them through their phone's share sheet (WhatsApp etc.).
// Nothing is uploaded to a server. If the share sheet isn't available, WhatsApp opens with a note to attach the photos.
export function PhotosCard() {
  const [pics, setPics] = useState<Pic[]>([]);
  const [note, setNote] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const add = (files: FileList | null) => {
    if (!files) return;
    const next = Array.from(files).filter((f) => f.type.startsWith("image/")).map((file, i) => ({ id: Date.now() + i, file, url: URL.createObjectURL(file) }));
    setPics((p) => [...p, ...next]);
    setNote("");
  };
  const remove = (id: number) => setPics((p) => {
    const gone = p.find((x) => x.id === id);
    if (gone) URL.revokeObjectURL(gone.url);
    return p.filter((x) => x.id !== id);
  });
  const text = `Photos for ${invite.groom} & ${invite.bride}'s wedding album`;
  const openChat = () => {
    window.open(`https://wa.me/${invite.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setNote("WhatsApp is open. Attach your photos in the chat to send them.");
  };
  const share = async () => {
    const files = pics.map((p) => p.file);
    if (typeof navigator !== "undefined" && navigator.canShare?.({ files })) {
      try {
        await navigator.share({ files, text });
        setNote("Thank you for sharing!");
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
      }
    }
    openChat();
  };
  return (
    <Card>
      <Art src="/art/corner-top.webp" kind="drop" origin="top left" />
      <Art src="/art/lotus.webp" kind="rise" origin="bottom" />
      <Reveal kind="rise" className="absolute inset-x-0 top-[26%] flex flex-col items-center gap-[3cqw] px-[9cqw] text-center">
        <h2 className={`font-names text-[12cqw]`}>Share Photos</h2>
        <p className="text-[3.8cqw] italic">Clicked a lovely moment of the couple?<br />Add it to their wedding album</p>
        <button type="button" onClick={() => input.current?.click()} className="flex w-full flex-col items-center gap-[1.5cqw] rounded-md border border-dashed border-gold bg-white/50 py-[6cqw] text-[4cqw]">
          <Camera className="size-[6cqw] text-gold" />Tap to add photos of the couple
        </button>
        <input ref={input} type="file" accept="image/*" multiple hidden onChange={(e) => { add(e.target.files); e.target.value = ""; }} />
        {pics.length > 0 && (
          <>
            <div className="grid max-h-[40cqw] w-full grid-cols-4 gap-[2cqw] overflow-y-auto">
              {pics.map((p) => (
                <div key={p.id} className="relative aspect-square overflow-hidden rounded">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.url} alt={p.file.name} className="size-full object-cover" />
                  <button type="button" aria-label={`Remove ${p.file.name}`} onClick={() => remove(p.id)} className="absolute right-[1cqw] top-[1cqw] flex size-[5cqw] items-center justify-center rounded-full bg-black/55 text-white">
                    <X className="size-[3.4cqw]" />
                  </button>
                </div>
              ))}
            </div>
            <button type="button" onClick={share} className={pill}>
              <Send className="size-[3.8cqw]" />Send {pics.length} photo{pics.length > 1 ? "s" : ""} on WhatsApp
            </button>
          </>
        )}
        {note && <p className="text-[3.4cqw] italic text-gold">{note}</p>}
      </Reveal>
    </Card>
  );
}

export function RsvpCard() {
  return (
    <Card>
      <Art src="/art/rsvp-top.webp" kind="drop" origin="top right" />
      <Art src="/art/rsvp-bottom.webp" kind="rise" origin="bottom left" />
      <Reveal kind="rise" className="absolute inset-x-0 top-[28%] flex flex-col items-center gap-[2cqw] px-[10cqw] text-center">
        <p className="text-[3.8cqw] italic">Your gracious presence will make<br />our celebration truly special</p>
        <h2 className={`${hc} my-[2cqw] text-[14cqw] leading-none`}>RSVP</h2>
        {invite.rsvp.map((r) => (
          <div key={r.name} className="flex flex-col items-center gap-[2cqw]">
            <p className="text-[4.4cqw]">{r.name}</p>
            {r.address && <p className="-mt-[1cqw] max-w-[64cqw] text-[3.4cqw] italic lining-nums">{r.address}</p>}
            {r.phone && (
              <a href={`tel:${r.phone.replace(/[^\d+]/g, "")}`} className={pill}>
                <Phone className="size-[3.8cqw] text-gold" />{r.phone}
              </a>
            )}
          </div>
        ))}
        <div className="mt-[3cqw] flex flex-col items-end self-end text-right">
          <p className="text-[3.4cqw] italic text-gold">With Best Compliments from:</p>
          {invite.complimentsFrom.map((n) => <p key={n} className="text-[4cqw] font-semibold">{n}</p>)}
        </div>
      </Reveal>
    </Card>
  );
}

export function VenueCard() {
  return (
    <Card>
      <Art src="/art/venue-top.webp" kind="drop" origin="top right" />
      <Art src="/art/venue-bottom.webp" kind="rise" origin="bottom" />
      <Reveal kind="rise" className="absolute inset-x-0 top-[11%] flex flex-col items-center px-[8cqw] text-center">
        <Eyebrow>The venue</Eyebrow>
        <h2 className={`${h} mt-[2cqw] max-w-[70cqw] text-[12cqw] leading-[1.05]`}>{invite.venueName}</h2>
        <p className="mt-[2cqw] text-[4cqw]">{invite.venueAddress}</p>
        <a href={invite.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${pill} mt-[3cqw]`}><MapPin className="size-[3.8cqw] text-gold" />Open in Google Maps</a>
        <div className="mt-[4cqw] h-[30cqw] w-[64cqw] overflow-hidden rounded-md border border-gold/40 shadow-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={invite.resortPhoto} alt={invite.venueName} className="size-full object-cover" />
        </div>
        <p className="mt-[3cqw] text-[3.4cqw] italic text-ink/80">With best compliments: {invite.withBestCompliments}</p>
      </Reveal>
    </Card>
  );
}
