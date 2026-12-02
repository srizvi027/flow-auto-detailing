"use client";
import Image from "next/image";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Lang, T, waLink } from "@/lib/data";

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: typeof T.es }>({ lang: "es", setLang: () => {}, t: T.es });
export const useLang = () => useContext(Ctx);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setL] = useState<Lang>("es"); // Spanish is always the default
  useEffect(() => { try { const s = localStorage.getItem("flow-lang"); if (s === "en" || s === "es") setL(s); } catch {} }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = (l: Lang) => { setL(l); try { localStorage.setItem("flow-lang", l); } catch {} };
  return <Ctx.Provider value={{ lang, setLang, t: T[lang] }}>{children}</Ctx.Provider>;
}

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const r = useReducedMotion();
  return (
    <motion.div className={className} initial={r ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>
  );
}

export function Wordmark({ size = "text-2xl" }: { size?: string }) {
  const heightClass = size === "text-sm" ? "h-10" : "h-14";
  return (
    <Image
      src="/images/logo.png"
      alt="FLOW AUTO DETAILING"
      width={160}
      height={160}
      className={`${heightClass} w-auto object-contain`}
      priority
    />
  );
}

export function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Language" className="flex items-center text-xs font-semibold tracking-widest">
      {(["es", "en"] as Lang[]).map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="mx-2 h-3 w-px bg-silver/30" />}
          <button onClick={() => setLang(l)} aria-pressed={lang === l} className={`py-2 transition-colors ${lang === l ? "text-green" : "text-silver/60 hover:text-silver"}`}>{l.toUpperCase()}</button>
        </span>
      ))}
    </div>
  );
}

export function Cta({ href, children, variant = "primary", wa = false, className = "" }: { href: string; children: ReactNode; variant?: "primary" | "ghost"; wa?: boolean; className?: string }) {
  const base = "group inline-flex items-center justify-center gap-3 px-7 py-4 text-xs font-bold tracking-[.18em] transition-all duration-300";
  const v = variant === "primary" ? "bg-green text-ink hover:bg-silver" : "border border-silver/30 text-silver hover:border-green hover:text-green";
  const ext = href.startsWith("http");
  return (
    <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`${base} ${v} ${className}`}>
      {wa && <MessageCircle size={16} aria-hidden />}{children}
    </a>
  );
}

export function SectionHead({ label, title, className = "" }: { label: string; title: string; className?: string }) {
  return (
    <Reveal className={className}>
      <div className="flex items-center gap-4"><span className="h-px w-10 bg-green" /><p className="text-[11px] font-semibold tracking-[.32em] text-green">{label}</p></div>
      <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.2rem,6vw,5.2rem)] font-bold uppercase leading-[.95] tracking-tight">{title}</h2>
    </Reveal>
  );
}

export const WA_DEFAULT = (t: typeof T.es) => waLink(t.booking.msg);
