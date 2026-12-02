"use client";
import { useCallback, useState } from "react";
import Loader from "./Loader";
import Header from "./Header";
import { Hero, Services, Work, Why, Instagram, Area, Booking, Contact, Footer } from "./Sections";

export default function Site() {
  const [go, setGo] = useState(false);
  const done = useCallback(() => setGo(true), []);
  return (
    <>
      <Loader onDone={done} />
      <Header />
      <main>
        <Hero go={go} /><Services /><Work /><Why /><Instagram /><Area /><Booking /><Contact />
      </main>
      <Footer />
    </>
  );
}
