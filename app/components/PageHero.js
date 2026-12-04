"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SafeImage from "./SafeImage";

// Same nav as the landing page, but with absolute links so they work from /about.
const NAV = [
  { id: "home", label: "Home", href: "/" },
  { id: "services", label: "Services", href: "/services" },
  { id: "about", label: "About Us", href: "/about" },
  { id: "doctors", label: "Doctors", href: "/doctors" },
  { id: "contact", label: "Contact", href: "/contact" },
];

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const glass =
  "bg-white/15 backdrop-blur-md border border-white/25 text-white hover:bg-white/25 transition-colors";

function ToothIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 3C4.8 3 3 4.8 3 7.2c0 1.6.6 2.7 1.1 4.2.6 1.7.6 4.1 1.2 6.1.3 1.1 1 1.5 1.6 1.5 1.2 0 1.4-1.6 1.7-3 .2-1 .6-1.6 1.4-1.6s1.2.6 1.4 1.6c.3 1.4.5 3 1.7 3 .6 0 1.3-.4 1.6-1.5.6-2 .6-4.4 1.2-6.1.5-1.5 1.1-2.6 1.1-4.2C21 4.8 19.2 3 17 3c-1.7 0-2.6.9-5 .9S8.7 3 7 3Z" />
    </svg>
  );
}

function ArrowIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

export default function PageHero({ active = "home", line1, line2, text }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  return (
    <>
      <style>{`
        /* Same root scaling as the landing page so both pages feel the same size */
        @media (min-width:1536px){html{font-size:clamp(14px,min(1.04vw,1.85vh),22px)}}
        @media (min-width:1024px) and (max-width:1535px) and (max-height:864px){html{font-size:clamp(14px,1.85vh,16px)}}
        @media (prefers-reduced-motion:no-preference){
          @keyframes ab-rise{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
          @keyframes ab-drop{from{opacity:0;transform:translateY(-16px)}to{opacity:1;transform:none}}
          .ab-rise{animation:ab-rise .9s cubic-bezier(.2,.7,.2,1) var(--d,0ms) backwards}
          .ab-drop{animation:ab-drop .8s cubic-bezier(.2,.7,.2,1) var(--d,0ms) backwards}
          .ab-lift{transition:transform .35s cubic-bezier(.2,.7,.2,1),background-color .3s,color .3s}
          .ab-lift:hover{transform:translateY(-3px)}
        }
      `}</style>

      <section
        id="home"
        className="relative mx-auto flex w-full max-w-[120rem] flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-slate-500 to-slate-800 text-white min-h-[32rem] sm:min-h-[36rem] lg:min-h-[min(40rem,70svh)] lg:rounded-[1.75rem]"
      >
        <SafeImage
          src="/images/about-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/30 to-slate-900/70 lg:bg-gradient-to-r lg:from-slate-900/70 lg:via-slate-900/25 lg:to-transparent" />

        <div className="relative z-10 flex flex-1 flex-col px-4 pb-6 pt-4 sm:px-6 sm:pb-8 sm:pt-5 lg:px-8 lg:pb-10 lg:pt-6">
          {/* Header */}
          <header className="ab-drop relative flex items-center justify-between gap-3">
            <Link href="/" className={`flex items-center gap-2 text-lg font-semibold tracking-tight ${focus}`}>
              <ToothIcon />
              Dentora
            </Link>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-2">
                {NAV.map((item) => {
                  const isActive = item.id === active;
                  return (
                    <li
                      key={item.id}
                      className={`rounded-full border border-white/25 transition-colors ${isActive ? "bg-white" : "bg-white/15 hover:bg-white/25"}`}
                    >
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`block rounded-full px-5 py-2 text-xs font-medium ${focus} ${isActive ? "text-slate-900" : "text-white"}`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="#contact"
                data-book
                className={`ab-lift rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-100 sm:px-5 sm:py-2.5 ${focus}`}
              >
                Book a Visit
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className={`grid h-9 w-9 place-items-center rounded-full sm:h-10 sm:w-10 lg:hidden ${glass} ${focus}`}
              >
                <MenuIcon open={menuOpen} />
              </button>
            </div>

            {menuOpen && (
              <nav
                id="mobile-menu"
                aria-label="Primary"
                className="absolute right-0 top-full z-20 mt-3 w-full max-w-xs rounded-2xl border border-white/25 bg-slate-900/80 p-2 shadow-xl backdrop-blur-xl lg:hidden"
              >
                <ul className="flex flex-col">
                  {NAV.map((item) => {
                    const isActive = item.id === active;
                    return (
                      <li key={item.id}>
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          aria-current={isActive ? "page" : undefined}
                          className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${focus} ${isActive ? "bg-white text-slate-900" : "text-white hover:bg-white/15"}`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}
          </header>

          {/* Headline block */}
          <div className="mt-14 sm:mt-20 lg:mt-[clamp(2rem,8vh,5rem)] lg:max-w-[42.5rem]">
            <h1 className="text-[clamp(2.1rem,8.5vw,4.25rem)] font-medium leading-[1.08] tracking-tight lg:text-[clamp(3rem,min(6vw,10vh),5rem)]">
              <span className="ab-rise block" style={{ "--d": "150ms" }}>{line1}</span>
              <span className="ab-rise block sm:pl-12 md:pl-20" style={{ "--d": "280ms" }}>{line2}</span>
            </h1>

            <p
              className="ab-rise mt-5 w-full max-w-[23.75rem] text-[0.8125rem] leading-relaxed text-white/85 sm:mt-8 sm:text-sm"
              style={{ "--d": "420ms" }}
            >
              {text}
            </p>

            <a
              href="#contact"
              data-book
              style={{ "--d": "540ms" }}
              className={`ab-rise ab-lift group mt-7 inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-sm font-semibold text-slate-900 shadow-lg shadow-black/10 transition-colors hover:bg-slate-100 sm:mt-8 sm:gap-4 sm:pl-6 ${focus}`}
            >
              <span className="whitespace-nowrap">Book an Appointment</span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#2D7BFF] text-white transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none">
                <ArrowIcon />
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
