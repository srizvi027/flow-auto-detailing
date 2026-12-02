"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_IDS, waLink } from "@/lib/data";
import { Cta, LangSwitch, Wordmark, useLang } from "./ui";

export default function Header() {
  const { t } = useLang();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setSolid(scrollY > 40); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid || open ? "bg-ink" : "bg-transparent"}`}>
      <div className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between px-5 md:px-10">
        <a href="#top" aria-label="FLOW AUTO DETAILING"><Wordmark /></a>
        <nav aria-label="Main" className="hidden items-center gap-8 xl:flex">
          {t.nav.map((n, i) => (
            <a key={n} href={`#${NAV_IDS[i]}`} className="group relative py-2 text-[11px] font-medium uppercase tracking-[.2em] text-silver/80 transition-colors hover:text-silver">
              {n}<span className="absolute -bottom-0.5 left-0 h-px w-0 bg-green transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <LangSwitch />
          <Cta href={waLink(t.booking.msg)} wa className="hidden !px-5 !py-3 md:inline-flex">{t.book}</Cta>
          <button className="p-2 xl:hidden" aria-label={t.menu} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      <div className={`h-px bg-gradient-to-r from-transparent via-green/70 to-transparent transition-opacity duration-500 ${solid || open ? "opacity-100" : "opacity-0"}`} />
      <AnimatePresence>
        {open && (
          <motion.nav aria-label="Mobile" initial={{ height: 0 }} animate={{ height: "calc(100dvh - 73px)" }} exit={{ height: 0 }} transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
            className="overflow-hidden bg-ink xl:hidden">
            <div className="flex h-full flex-col justify-between px-5 pb-10 pt-6">
              <ul>{t.nav.map((n, i) => (
                <motion.li key={n} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.06 }}>
                  <a href={`#${NAV_IDS[i]}`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-silver/10 py-4 font-display text-3xl font-bold uppercase">
                    <span className="text-xs text-gold">0{i + 1}</span>{n}</a>
                </motion.li>))}
              </ul>
              <Cta href={waLink(t.booking.msg)} wa>{t.book}</Cta>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
