"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SafeImage from "./SafeImage";
import { SERVICES } from "../services/data";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", current: true },
  { label: "About Us", href: "/about" },
  { label: "Doctors", href: "/doctors" },
  { label: "Contact", href: "/contact" },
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

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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

export default function ServicesHero() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu with Escape, and when the screen grows to desktop.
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
        @media (prefers-reduced-motion:no-preference){
          @keyframes sv-rise{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
          @keyframes sv-drop{from{opacity:0;transform:translateY(-16px)}to{opacity:1;transform:none}}
          .sv-rise{animation:sv-rise .9s cubic-bezier(.2,.7,.2,1) var(--d,0ms) backwards}
          .sv-drop{animation:sv-drop .8s cubic-bezier(.2,.7,.2,1) var(--d,0ms) backwards}
        }
      `}</style>

      <div className="p-1.5 pb-0 sm:p-2 sm:pb-0">
        <section className="relative mx-auto flex min-h-[min(40rem,calc(100svh-1rem))] w-full max-w-[120rem] flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-slate-500 to-slate-800 text-white lg:rounded-[1.75rem]">
          <SafeImage
            src="/images/Modern Dental Clinic Interior.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900/75 lg:bg-gradient-to-r lg:from-slate-900/70 lg:via-slate-900/35 lg:to-slate-900/10" />

          <div className="relative z-10 flex flex-1 flex-col px-4 pb-4 pt-4 sm:px-6 sm:pb-5 sm:pt-5 lg:px-8 lg:pb-6 lg:pt-6">
            {/* Header */}
            <header className="sv-drop relative flex items-center justify-between gap-3">
              <Link href="/" className={`flex items-center gap-2 text-lg font-semibold tracking-tight ${focus}`}>
                <ToothIcon />
                Dentora
              </Link>

              <nav aria-label="Primary" className="hidden lg:block">
                <ul className="flex items-center gap-2">
                  {NAV.map((item) => (
                    <li
                      key={item.label}
                      className={`rounded-full border border-white/25 ${item.current ? "bg-white" : "bg-white/15 transition-colors hover:bg-white/25"}`}
                    >
                      <Link
                        href={item.href}
                        aria-current={item.current ? "page" : undefined}
                        className={`block rounded-full px-5 py-2 text-xs font-medium ${focus} ${item.current ? "text-slate-900" : "text-white"}`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex items-center gap-2">
                <a
                  href="#contact"
                  data-book
                  className={`rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-100 sm:px-5 sm:py-2.5 ${focus}`}
                >
                  Book a Visit
                </a>
                <button
                  type="button"
                  onClick={() => setMenuOpen((o) => !o)}
                  aria-expanded={menuOpen}
                  aria-controls="services-mobile-menu"
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  className={`grid h-9 w-9 place-items-center rounded-full sm:h-10 sm:w-10 lg:hidden ${glass} ${focus}`}
                >
                  <MenuIcon open={menuOpen} />
                </button>
              </div>

              {menuOpen && (
                <nav
                  id="services-mobile-menu"
                  aria-label="Primary"
                  className="absolute right-0 top-full z-20 mt-3 w-full max-w-xs rounded-2xl border border-white/25 bg-slate-900/80 p-2 shadow-xl backdrop-blur-xl lg:hidden"
                >
                  <ul className="flex flex-col">
                    {NAV.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          aria-current={item.current ? "page" : undefined}
                          className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${focus} ${item.current ? "bg-white text-slate-900" : "text-white hover:bg-white/15"}`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </header>

            {/* Headline */}
            <div className="mt-12 sm:mt-16 lg:mt-20 lg:max-w-[42.5rem]">
              <h1 className="text-[clamp(2.1rem,8.5vw,4.25rem)] font-medium leading-[1.08] tracking-tight lg:text-[clamp(3rem,6vw,5rem)]">
                <span className="sv-rise block" style={{ "--d": "150ms" }}>Everything Your</span>
                <span className="sv-rise block sm:pl-12 md:pl-20" style={{ "--d": "280ms" }}>Smile Needs</span>
              </h1>

              <p
                className="sv-rise mt-5 w-full max-w-[20.625rem] text-[0.8125rem] leading-relaxed text-white/85 sm:mt-10 sm:max-w-[23.75rem] sm:text-sm"
                style={{ "--d": "420ms" }}
              >
                From routine checkups to retainers, every treatment is explained before it starts and
                planned around you.
              </p>

              <a
                href="#contact"
                data-book
                style={{ "--d": "540ms" }}
                className={`sv-rise group mt-7 inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-sm font-semibold text-slate-900 shadow-lg shadow-black/10 transition-colors hover:bg-slate-100 sm:mt-8 sm:gap-4 sm:pl-6 ${focus}`}
              >
                <span className="whitespace-nowrap">Book an Appointment</span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#2D7BFF] text-white transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none">
                  <ArrowIcon />
                </span>
              </a>
            </div>

            {/* Jump links to each treatment */}
            <div className="mt-auto flex flex-col gap-5 pt-10 sm:pt-12">
              <div
                role="group"
                aria-label="Jump to a treatment"
                className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:mx-0 md:flex-wrap md:overflow-visible md:p-0 [&::-webkit-scrollbar]:hidden"
              >
                {SERVICES.map((s, i) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    style={{ "--d": `${700 + i * 70}ms` }}
                    className={`sv-rise shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium ${glass} ${focus}`}
                  >
                    {s.name}
                  </a>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-white/25 pt-4 text-[0.6875rem] text-white/80">
                <span>Your Teeth Our Science</span>
                <a href="#treatments" className={`rounded py-1 hover:text-white ${focus}`}>
                  Scroll for More
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}