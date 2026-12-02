"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Instagram as IgIcon, MessageCircle, Play, X } from "lucide-react";
import { BIZ, NAV_IDS, SERVICES, WORK, waLink } from "@/lib/data";
import { Cta, LangSwitch, Reveal, SectionHead, Wordmark, useLang } from "./ui";
import ripple from "./ripple.json";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });
const wrap = "mx-auto max-w-[1500px] px-5 md:px-10";

/* ───────── HERO ───────── */
export function Hero({ go }: { go: boolean }) {
  const { t, lang } = useLang();
  const r = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", r ? "0%" : "18%"]);
  const [i, setI] = useState(0);
  const slides = [WORK[0], WORK[1]];
  useEffect(() => { if (r) return; const id = setInterval(() => setI((n) => (n + 1) % slides.length), 7000); return () => clearInterval(id); }, [r, slides.length]);
  const h = t.hero;
  const lines = [{ s: h.l1, c: "text-silver" }, { s: h.l2, c: "text-green" }, { s: h.l3, c: "text-silver/90 !text-[clamp(1.4rem,3.6vw,3.2rem)] !leading-tight mt-3" }];
  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 -top-[5%] h-[110%]">
        {slides.map((s, n) => (
          <div key={s.src} className={`absolute inset-0 transition-opacity duration-[1600ms] ${n === i ? "opacity-100" : "opacity-0"}`}>
            <Image src={s.src} alt={s.alt[lang]} fill priority={n === 0} sizes="100vw" className="kb object-cover" />
          </div>
        ))}
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" />
      <div className={`${wrap} relative w-full pb-16 pt-32 md:pb-24`}>
        <motion.div initial={{ opacity: 0 }} animate={go ? { opacity: 1 } : {}} transition={{ delay: 0.1 }} className="flex items-center gap-4">
          <span className="relative h-px w-16 overflow-hidden bg-green/30"><span className="run-line absolute inset-0 bg-green" /></span>
          <p className="text-[11px] font-semibold tracking-[.28em] text-gold">{h.label}</p>
        </motion.div>
        <h1 className="mt-6 font-display font-bold uppercase leading-[.9] tracking-tighter text-[clamp(2.8rem,9.5vw,8.6rem)]">
          {lines.map((l, n) => (
            <span key={n} className="block overflow-hidden pb-1">
              <motion.span className={`block ${l.c}`} initial={{ y: r ? 0 : "110%" }} animate={go ? { y: 0 } : {}} transition={{ duration: r ? 0 : 0.9, delay: 0.15 + n * 0.12, ease: [0.2, 0.7, 0.2, 1] }}>{l.s}</motion.span>
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={go ? { opacity: 1, y: 0 } : {}} transition={{ delay: r ? 0 : 0.7, duration: 0.8 }}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-silver/80 md:text-lg">{h.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Cta href={waLink(t.booking.msg)} wa>{h.cta1}</Cta>
            <Cta href="#trabajo" variant="ghost">{h.cta2}</Cta>
          </div>
          <p className="mt-10 text-[10px] font-medium tracking-[.3em] text-silver/50">{h.tag}</p>
        </motion.div>
        <a href="#servicios" aria-label={h.scroll} className="absolute bottom-10 right-5 hidden flex-col items-center gap-3 text-[10px] tracking-[.3em] text-silver/60 md:flex">
          <span style={{ writingMode: "vertical-rl" }}>{h.scroll}</span><ChevronDown size={16} className="animate-bounce text-green" />
        </a>
      </div>
    </section>
  );
}

/* ───────── SERVICES ───────── */
export function Services() {
  const { t } = useLang();
  const s = t.services;
  return (
    <section id="servicios" className="py-24 md:py-40">
      <div className={wrap}>
        <SectionHead label={s.label} title={s.title} />
        <div className="mt-16 md:mt-24">
          {SERVICES.map((sv, n) => {
            const it = s.items[sv.id]; const flip = n % 2 === 1;
            const text = (
              <div className={`flex flex-col justify-between ${sv.img ? "md:col-span-5" : "md:col-span-8"}`}>
                <span className="outline-num font-display text-[clamp(5rem,12vw,10rem)] font-bold leading-none">0{n + 1}</span>
                <div className="mt-6">
                  <h3 className={`font-display font-bold uppercase leading-none tracking-tight transition-colors duration-500 group-hover:text-green ${sv.img ? "text-4xl md:text-5xl" : "text-[clamp(2.4rem,7vw,6rem)]"}`}>{it.n}</h3>
                  <p className="mt-5 max-w-md text-silver/70">{it.d}</p>
                  <a href={waLink(s.msg(it.n))} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 border-b border-green pb-1 text-[11px] font-bold tracking-[.2em] text-green transition-colors hover:text-silver">
                    {s.cta} <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            );
            return (
              <Reveal key={sv.id}>
                <article className={`group grid gap-8 border-t border-silver/15 py-10 md:grid-cols-12 md:gap-12 md:py-14 ${flip ? "md:[&>*:first-child]:order-2" : ""}`}>
                  {text}
                  {sv.img ? (
                    <motion.div initial={{ clipPath: "inset(0 0 100% 0)" }} whileInView={{ clipPath: "inset(0 0 0% 0)" }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 1.1, ease: [0.7, 0, 0.2, 1] }}
                      className="relative aspect-[4/3] overflow-hidden md:col-span-7 md:aspect-[16/11]">
                      <Image src={sv.img} alt={it.n} fill sizes="(min-width:768px) 58vw, 100vw" style={{ objectPosition: sv.pos }} className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                      <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-green transition-transform duration-700 group-hover:scale-x-100" />
                    </motion.div>
                  ) : <div className="hidden items-end md:col-span-4 md:flex"><div className="h-px w-full origin-right scale-x-[.3] bg-green/60 transition-transform duration-700 group-hover:scale-x-100" /></div>}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────── WORK ───────── */
export function Work() {
  const { t, lang } = useLang();
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const cats = Array.from(new Set(WORK.map((w) => w.cat)));
  const list = WORK.filter((w) => cat === "all" || w.cat === cat);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); if (e.key === "ArrowRight") setOpen((o) => (o! + 1) % list.length); if (e.key === "ArrowLeft") setOpen((o) => (o! - 1 + list.length) % list.length); };
    addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open, list.length]);
  const cur = open !== null ? list[open] : null;
  return (
    <section id="trabajo" className="bg-[#0a0809] py-24 md:py-40">
      <div className={wrap}>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHead label={t.work.label} title={t.work.title} />
          {cats.length > 1 && (
            <div className="flex flex-wrap gap-2" role="group">
              {["all", ...cats].map((c) => (
                <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`px-4 py-2 text-[11px] font-semibold tracking-[.16em] transition-colors ${cat === c ? "bg-green text-ink" : "border border-silver/20 text-silver/70 hover:border-green"}`}>
                  {(c === "all" ? t.work.all : t.work.cats[c]).toUpperCase()}</button>
              ))}
            </div>
          )}
        </div>
        <div className="mt-14 grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-4">
          {list.map((w, n) => (
            <motion.button key={w.src} layout onClick={() => setOpen(n)} aria-label={w.alt[lang]}
              initial={{ clipPath: "inset(100% 0 0 0)" }} whileInView={{ clipPath: "inset(0% 0 0 0)" }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 1, ease: [0.7, 0, 0.2, 1] }}
              className={`group relative overflow-hidden ${w.span} ${w.aspect}`}>
              {w.type === "video"
                ? <><Image src={w.poster ?? ""} alt={w.alt[lang]} fill sizes="100vw" className="object-cover" /><Play className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-silver" size={44} /></>
                : <Image src={w.src} alt={w.alt[lang]} fill loading="lazy" sizes="(min-width:768px) 60vw, 100vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" />}
              <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute bottom-4 left-4 translate-y-3 bg-ink/80 px-3 py-1.5 text-[10px] font-semibold tracking-[.2em] text-green opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">{t.work.cats[w.cat].toUpperCase()}</span>
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {cur && (
          <motion.div role="dialog" aria-modal="true" aria-label={cur.alt[lang]} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 p-4 md:p-10" onClick={() => setOpen(null)}>
            <button aria-label={t.work.close} className="absolute right-5 top-5 p-2 text-silver hover:text-green" onClick={() => setOpen(null)}><X /></button>
            {list.length > 1 && <>
              <button aria-label={t.work.prev} className="absolute left-2 p-3 hover:text-green md:left-6" onClick={(e) => { e.stopPropagation(); setOpen((open! - 1 + list.length) % list.length); }}><ChevronLeft size={32} /></button>
              <button aria-label={t.work.next} className="absolute right-2 p-3 hover:text-green md:right-6" onClick={(e) => { e.stopPropagation(); setOpen((open! + 1) % list.length); }}><ChevronRight size={32} /></button></>}
            <motion.div key={cur.src} initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative h-full w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
              {cur.type === "video"
                ? <video src={cur.src} poster={cur.poster} controls autoPlay playsInline className="h-full w-full object-contain" />
                : <Image src={cur.src} alt={cur.alt[lang]} fill sizes="100vw" className="object-contain" />}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ───────── WHY ───────── */
export function Why() {
  const { t } = useLang();
  return (
    <section id="nosotros" className="relative overflow-hidden py-24 md:py-40">
      <span aria-hidden className="outline-num pointer-events-none absolute -right-6 top-10 select-none font-display text-[32vw] font-bold italic leading-none opacity-40">FLOW</span>
      <div className={`${wrap} relative`}>
        <SectionHead label={t.why.label} title={t.why.title} />
        <div className="mt-16 md:ml-[30%] md:mt-24">
          {t.why.items.map((it, n) => (
            <Reveal key={it.n} delay={n * 0.05}>
              <div className="group relative grid gap-3 py-8 md:grid-cols-[1fr_1.2fr] md:gap-10 md:py-10">
                <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.7, 0, 0.2, 1] }} className="absolute inset-x-0 top-0 h-px origin-left bg-green/70" />
                <h3 className="font-display text-3xl font-bold uppercase tracking-tight transition-colors group-hover:text-gold md:text-4xl">{it.n}</h3>
                <p className="max-w-md self-center text-silver/70">{it.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── INSTAGRAM ───────── */
export function Instagram() {
  const { t, lang } = useLang();
  const g = t.ig;
  return (
    <section id="instagram" className="border-y border-silver/10 bg-[#0a0809] py-24 md:py-32">
      <div className={wrap}>
        <div className="grid items-end gap-10 md:grid-cols-12">
          <SectionHead label={g.label} title={g.title} className="md:col-span-7" />
          <Reveal className="md:col-span-5 md:text-right">
            <div className="flex items-center gap-3 md:justify-end"><IgIcon className="text-green" /><span className="font-display text-xl font-bold">{BIZ.handle}</span></div>
            <p className="mt-2 text-sm text-silver/60"><span className="font-display text-3xl font-bold text-gold">{BIZ.followers}</span> {g.followers}</p>
            <p className="mt-1 text-[11px] text-silver/40">{g.note}</p>
            <Cta href={BIZ.ig} className="mt-6">{g.cta}</Cta>
          </Reveal>
        </div>
        <div className="mt-14 grid grid-cols-3 gap-2 md:gap-4">
          {[WORK[1], WORK[2], WORK[0]].map((w, n) => (
            <a key={w.src} href={BIZ.ig} target="_blank" rel="noopener noreferrer" aria-label={`${BIZ.handle}`} className={`group relative block overflow-hidden ${n === 1 ? "aspect-[3/5] md:aspect-[4/5]" : "aspect-[3/5] md:aspect-square"}`}>
              <Image src={w.src} alt={w.alt[lang]} fill loading="lazy" sizes="33vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
              <span className="absolute inset-0 flex items-center justify-center bg-ink/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100"><IgIcon className="text-green" size={30} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── SERVICE AREA ───────── */
export function Area() {
  const { t } = useLang();
  const a = t.area;
  return (
    <section id="ubicacion" className="py-24 md:py-40">
      <div className={`${wrap} grid items-center gap-16 md:grid-cols-12`}>
        <div className="md:col-span-7">
          <SectionHead label={a.label} title={a.title} />
          <Reveal delay={0.1}><p className="mt-8 max-w-xl text-lg text-silver/70">{a.copy}</p></Reveal>
          <ul className="mt-12">
            {BIZ.areas.map((x, n) => (
              <li key={x} className="group flex items-baseline justify-between border-t border-silver/15 py-5 transition-all duration-500 hover:pl-4 last:border-b">
                <span className="font-display text-3xl font-bold uppercase tracking-tight transition-colors group-hover:text-green md:text-5xl">{x}</span>
                {n === 0 && <span className="text-[10px] font-semibold tracking-[.3em] text-gold">{a.base.toUpperCase()}</span>}
              </li>
            ))}
          </ul>
        </div>
        <Reveal className="md:col-span-5">
          <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-md" fill="none" aria-hidden>
            {[60, 110, 160, 195].map((r, n) => <circle key={r} cx="200" cy="200" r={r} stroke="#66B51F" strokeOpacity={0.55 - n * 0.1} strokeDasharray={n % 2 ? "2 7" : "0"} />)}
            <path d="M200 0V400M0 200H400" stroke="#DFE3DD" strokeOpacity=".12" />
            {[[290, 120], [120, 140], [300, 280], [140, 300]].map(([x, y], n) => <circle key={n} cx={x} cy={y} r="4" fill="#D2CA88" />)}
            <circle cx="200" cy="200" r="7" fill="#66B51F" /><circle cx="200" cy="200" r="7" stroke="#66B51F" className="animate-ping" style={{ transformOrigin: "200px 200px" }} />
          </svg>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── BOOKING ───────── */
export function Booking() {
  const { t } = useLang();
  const b = t.booking; const r = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-green py-24 text-ink md:py-36">
      {!r && <div aria-hidden className="pointer-events-none absolute -right-20 top-1/2 h-[520px] w-[520px] -translate-y-1/2 opacity-30"><Lottie animationData={ripple} loop /></div>}
      <div className={`${wrap} relative`}>
        <Reveal>
          <h2 className="max-w-5xl font-display text-[clamp(2.4rem,7vw,6.5rem)] font-bold uppercase leading-[.92] tracking-tighter">{b.title}</h2>
          <p className="mt-8 max-w-xl text-lg text-ink/80">{b.copy}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={waLink(b.msg)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 bg-ink px-8 py-5 text-xs font-bold tracking-[.18em] text-silver transition-colors hover:bg-silver hover:text-ink"><MessageCircle size={16} />{b.cta}</a>
            <a href={BIZ.ig} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 border border-ink/50 px-8 py-5 text-xs font-bold tracking-[.18em] transition-colors hover:bg-ink hover:text-silver"><IgIcon size={16} />{b.ig}</a>
          </div>
          <p className="mt-6 font-display text-2xl font-bold">{BIZ.phone}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── CONTACT ───────── */
type F = Record<"name" | "phone" | "email" | "vehicle" | "service" | "location" | "message", string>;
const empty: F = { name: "", phone: "", email: "", vehicle: "", service: "", location: "", message: "" };

export function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const [v, setV] = useState<F>(empty);
  const [err, setErr] = useState<Partial<F>>({});
  const [st, setSt] = useState<"idle" | "sending" | "ok" | "fail">("idle");
  const validate = () => {
    const e: Partial<F> = {};
    if (!v.name.trim()) e.name = c.req;
    if (!v.phone.trim()) e.phone = c.req; else if (!/^[+\d][\d\s().-]{6,}$/.test(v.phone.trim())) e.phone = c.badPhone;
    if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = c.badEmail;
    if (!v.message.trim()) e.message = c.req;
    return e;
  };
  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate(); setErr(e);
    if (Object.keys(e).length) return;
    setSt("sending");
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      if (r.ok) { setSt("ok"); setV(empty); } else setSt("fail");
    } catch { setSt("fail"); }
  };
  const set = (k: keyof F) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });
  const cls = "w-full border-b border-silver/25 bg-transparent py-3 text-silver outline-none transition-colors placeholder:text-silver/30 focus:border-green";
  const Field = ({ k, type = "text", full = false }: { k: keyof F; type?: string; full?: boolean }) => (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
      <span className="text-[10px] font-semibold tracking-[.22em] text-gold">{c.f[k].toUpperCase()}</span>
      {k === "message" ? <textarea rows={4} value={v[k]} onChange={set(k)} className={cls} aria-invalid={!!err[k]} />
        : k === "service" ? (
          <select value={v[k]} onChange={set(k)} className={`${cls} bg-ink`}><option value="">{c.f.choose}</option>
            {Object.values(t.services.items).map((s) => <option key={s.n} value={s.n}>{s.n}</option>)}</select>)
        : <input type={type} value={v[k]} onChange={set(k)} className={cls} aria-invalid={!!err[k]} autoComplete={k === "name" ? "name" : k === "phone" ? "tel" : k === "email" ? "email" : "off"} />}
      {err[k] && <span role="alert" className="mt-1 block text-xs text-[#ff8a7a]">{err[k]}</span>}
    </label>
  );
  return (
    <section id="contacto" className="bg-[#0a0809] py-24 md:py-36">
      <div className={`${wrap} grid gap-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Reveal>
            <h2 className="font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold uppercase leading-[.95] tracking-tight">{c.title}</h2>
            <ul className="mt-12 space-y-6 text-silver/80">
              <li><a href={waLink(t.booking.msg)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-green"><MessageCircle className="text-green" /> WhatsApp · {BIZ.phone}</a></li>
              <li><a href={BIZ.ig} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-green"><IgIcon className="text-green" /> {BIZ.handle}</a></li>
              <li className="border-t border-silver/15 pt-6"><p className="text-[10px] font-semibold tracking-[.22em] text-gold">{c.area.toUpperCase()}</p><p className="mt-2">{BIZ.areas.join(" · ")}</p></li>
            </ul>
          </Reveal>
        </div>
        <Reveal className="md:col-span-7">
          <form onSubmit={submit} noValidate className="grid gap-x-8 gap-y-7 md:grid-cols-2">
            <Field k="name" /><Field k="phone" type="tel" /><Field k="email" type="email" /><Field k="vehicle" />
            <Field k="service" /><Field k="location" /><Field k="message" full />
            <div className="md:col-span-2">
              <button disabled={st === "sending"} className="inline-flex w-full items-center justify-center bg-green px-8 py-5 text-xs font-bold tracking-[.18em] text-ink transition-colors hover:bg-silver disabled:opacity-60 md:w-auto">{st === "sending" ? c.sending : c.send}</button>
              <div aria-live="polite" className="mt-5">
                {st === "ok" && <p className="text-green">{c.ok}</p>}
                {st === "fail" && (<div><p className="text-[#ff8a7a]">{c.fail}</p>
                  <Cta href={waLink(c.waMsg(v))} wa variant="ghost" className="mt-4">{c.wa}</Cta></div>)}
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── FOOTER ───────── */
export function Footer() {
  const { t } = useLang(); const f = t.footer;
  return (
    <footer className="relative border-t border-silver/10 bg-ink pb-8 pt-20">
      <div className="absolute inset-x-0 top-0 h-px overflow-hidden"><span className="run-line absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-green to-transparent" /></div>
      <div className={`${wrap} grid gap-12 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Image src="/images/logo.png" alt="FLOW AUTO DETAILING" width={160} height={160} className="h-28 w-28 object-contain" />
          <p className="mt-4 max-w-sm text-silver/60">{f.desc}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-2"><p className="text-[10px] font-semibold tracking-[.25em] text-gold">{f.links.toUpperCase()}</p>
          <ul className="mt-5 space-y-3 text-sm">{t.nav.map((n, i) => <li key={n}><a href={`#${NAV_IDS[i]}`} className="text-silver/70 hover:text-green">{n}</a></li>)}</ul></nav>
        <div className="md:col-span-2"><p className="text-[10px] font-semibold tracking-[.25em] text-gold">{f.areas.toUpperCase()}</p>
          <ul className="mt-5 space-y-3 text-sm text-silver/70">{BIZ.areas.map((a) => <li key={a}>{a}</li>)}</ul></div>
        <div className="md:col-span-3"><p className="text-[10px] font-semibold tracking-[.25em] text-gold">{f.social.toUpperCase()}</p>
          <ul className="mt-5 space-y-3 text-sm text-silver/70">
            <li><a href={waLink(t.booking.msg)} target="_blank" rel="noopener noreferrer" className="hover:text-green">WhatsApp {BIZ.phone}</a></li>
            <li><a href={BIZ.ig} target="_blank" rel="noopener noreferrer" className="hover:text-green">Instagram {BIZ.handle}</a></li></ul>
          <div className="mt-6"><LangSwitch /></div></div>
      </div>
      <div className={`${wrap} mt-16 flex flex-col justify-between gap-2 border-t border-silver/10 pt-6 text-xs text-silver/40 md:flex-row`}>
        <span>© 2026 FLOW AUTO DETAILING. {f.rights}</span><Wordmark size="text-sm" />
      </div>
    </footer>
  );
}
