"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/** FLOW brand intro: car outline draws, wordmark traces, green scan line sweeps, gold subtitle lands. Plays once per session. */
export default function Loader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(true);
  useEffect(() => {
    let seen = false; try { seen = sessionStorage.getItem("flow-loaded") === "1"; } catch {}
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => {
      setShow(false); onDone(); document.body.style.overflow = "";
      try { sessionStorage.setItem("flow-loaded", "1"); } catch {}
    }, seen ? 0 : reduce ? 400 : 2600);
    return () => { clearTimeout(t); document.body.style.overflow = ""; };
  }, [onDone]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div key="loader" role="status" aria-label="Loading FLOW AUTO DETAILING"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}>
          <svg viewBox="0 0 600 330" className="w-[min(86vw,640px)]" fill="none" aria-hidden>
            <defs><linearGradient id="sc" x1="0" x2="1"><stop offset="0" stopColor="#66B51F" stopOpacity="0" /><stop offset="1" stopColor="#66B51F" /></linearGradient></defs>
            <g stroke="#66B51F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path className="ld-car" pathLength={1} d="M40 150 C80 146 118 138 170 112 C215 90 262 84 318 84 C380 86 420 104 460 128 C500 134 548 140 560 150 L562 164 L40 164 Z" />
              <circle className="ld-car" pathLength={1} cx="150" cy="166" r="22" />
              <circle className="ld-car" pathLength={1} cx="452" cy="166" r="22" />
              <path className="ld-car" pathLength={1} d="M226 100 L300 98 L296 138 M312 98 L390 108 L420 136" />
            </g>
            <text className="ld-word" x="300" y="285" textAnchor="middle" stroke="#66B51F" strokeWidth="2" fontFamily="var(--font-space), sans-serif" fontWeight="700" fontStyle="italic" fontSize="132" letterSpacing="-4">FLOW</text>
            <rect className="ld-scan" x="0" y="72" width="40" height="3" fill="url(#sc)" />
            <g className="ld-gold">
              <line x1="190" y1="306" x2="410" y2="306" stroke="#D2CA88" strokeWidth="1" />
              <text x="300" y="326" textAnchor="middle" fill="#D2CA88" fontFamily="var(--font-inter), sans-serif" fontSize="12" letterSpacing="7" fontWeight="500">AUTO DETAILING</text>
            </g>
          </svg>
          <div className="mt-6 h-px w-40 overflow-hidden bg-silver/10"><div className="ld-bar h-full bg-green" /></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
