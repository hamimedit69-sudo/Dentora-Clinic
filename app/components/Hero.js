"use client";

import SafeImage from "./SafeImage";
import HeroBackground from "./HeroBackground";
import useScrollStage from "./useScrollStage";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const NAV = [
  { id: "home", label: "Home", href: "#home" },
  { id: "services", label: "Services", href: "/services" },
  { id: "about", label: "About Us", href: "/about" },
  { id: "doctors", label: "Doctors", href: "/doctors" },
  { id: "contact", label: "Contact", href: "/contact" },
];

const TREATMENTS = [
  { name: "Dental Checkup", link: "/services#dental-checkup" },
  { name: "Teeth Cleaning", link: "/services#teeth-cleaning" },
  { name: "Tooth Filling", link: "/services#tooth-filling" },
  { name: "Gum Treatment", link: "/services#gum-treatment" },
  { name: "Retainers", link: "/services#retainers" },
];

const TOTAL_SLIDES = 1;
const pad = (n) => String(n).padStart(2, "0");

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const glass =
  "bg-white/15 backdrop-blur-md border border-white/25 text-white hover:bg-white/25 transition-colors";
// Darker tint on phones so white text stays readable on the light peach photo; original look from lg up.
const glassReadable =
  "bg-slate-900/40 backdrop-blur-md border border-white/25 text-white hover:bg-slate-900/50 lg:bg-white/15 lg:hover:bg-white/25 transition-colors";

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

export default function Hero() {
  const [treatment, setTreatment] = useState(TREATMENTS[0]);
  const [slide, setSlide] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);

  // Pins the hero and tells the background video how far to play.
  const { enabled: scrubEnabled, stageRef, stickyRef, getProgress, stageStyle, stickyStyle } =
    useScrollStage({ extraVh: 1.3, playRange: 0.6 });

  // Which nav item is active, and where the white pill sits.
  const [active, setActive] = useState("home");
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const [animate, setAnimate] = useState(false);
  const itemRefs = useRef({});
  const lockRef = useRef(false);
  const lockTimer = useRef(null);

  // A click jumps the pill straight to the clicked item, and the scroll
  // tracker stays quiet until the page has finished scrolling there.
  const handleNavClick = (id) => {
    setActive(id);
    lockRef.current = true;
    clearTimeout(lockTimer.current);
    lockTimer.current = setTimeout(() => {
      lockRef.current = false;
    }, 1500);
  };

  // Scroll tracking: the active item follows the section you are reading.
  useEffect(() => {
    let raf = 0;
    let unlock;
    const pick = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let current = NAV[0].id;
      let best = -Infinity;
      for (const { id } of NAV) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= line && top > best) {
          best = top;
          current = id;
        }
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && document.getElementById("contact")) current = "contact";
      setActive(current);
    };
    const onScroll = () => {
      if (lockRef.current) {
        clearTimeout(unlock);
        unlock = setTimeout(() => {
          lockRef.current = false;
          pick();
        }, 150);
        return;
      }
      if (!raf) raf = requestAnimationFrame(pick);
    };
    pick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      clearTimeout(unlock);
      clearTimeout(lockTimer.current);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Move the white pill under the active item.
  useEffect(() => {
    const measure = () => {
      const li = itemRefs.current[active];
      if (li) setPill({ left: li.offsetLeft, width: li.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  // Turn the slide animation on only after the first position is set,
  // so the pill does not slide in from the left on page load.
  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const prev = () => setSlide((s) => (s === 1 ? TOTAL_SLIDES : s - 1));
  const next = () => setSlide((s) => (s === TOTAL_SLIDES ? 1 : s + 1));

  // Links to #home scroll to the very top of the page.
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest && e.target.closest('a[href="#home"]');
      if (!link) return;
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Close the mobile menu with Escape, and when the viewport grows to desktop.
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
        /* PHONES (< 640px): scale every rem-based size together, so all phones look like
           the Galaxy A55 (360x800 -> exactly 16px, the Tailwind default).
           Root size follows the SMALLER of width and height, so a wider or taller
           phone (iPhone 16 Pro Max 440x956) grows the content instead of leaving a gap.
           Floor of 14px stops very small/short screens from shrinking too far. */
        @media (max-width:639px){html{font-size:clamp(14px,min(4.444vw,2svh),20px)}}

        /* Root size follows the SMALLER of width and height, so the hero scales down
           together on shorter viewports (21.5in monitors, browser chrome, taskbars).
           1.85vh = 20px at 1080px tall, so the 1920x1080 look is unchanged. */
        @media (min-width:1536px){html{font-size:clamp(14px,min(1.04vw,1.85vh),22px)}}
        @media (min-width:1024px) and (max-width:1535px) and (max-height:864px){html{font-size:clamp(14px,1.85vh,16px)}}
        /* Short windows: keep the video card's photo, but put it beside the text */
        @media (min-width:1024px) and (max-height:780px){
          .hs-card{display:flex;align-items:center;gap:.75rem}
          .hs-card .hs-thumb{flex:none;width:5.5rem;height:5rem}
          .hs-card .hs-text{flex:1;min-width:0;padding:.25rem .5rem .25rem 0}
          .hs-card .hs-text p{font-size:.875rem;line-height:1.3}
          .hs-card .hs-meta{margin-top:.5rem}
        }
        /* Short windows (laptops with display scaling): keep the paragraph, just tighten the spacing */
        @media (min-width:1024px) and (max-height:700px){
          .hs-para{margin-top:.875rem !important;font-size:.8125rem;line-height:1.4}
          .hs-btn{margin-top:1.5rem !important;min-height:44px}
        }
        /* Only hide it when the window is truly tiny */
        @media (min-width:1024px) and (max-height:460px){.hs-para{display:none}}

        /* Motion: only for people who have not asked for reduced motion */
        @media (prefers-reduced-motion:no-preference){
          @keyframes hs-rise{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
          @keyframes hs-drop{from{opacity:0;transform:translateY(-16px)}to{opacity:1;transform:none}}
          @keyframes hs-fade{from{opacity:0}to{opacity:1}}
          @keyframes hs-pop{from{opacity:0;transform:translateY(60%)}to{opacity:1;transform:none}}
          @keyframes hs-ring{0%{box-shadow:0 0 0 0 rgba(255,255,255,.55)}70%,100%{box-shadow:0 0 0 14px rgba(255,255,255,0)}}
          .hs-rise{animation:hs-rise .9s cubic-bezier(.2,.7,.2,1) var(--d,0ms) backwards}
          .hs-drop{animation:hs-drop .8s cubic-bezier(.2,.7,.2,1) var(--d,0ms) backwards}
          .hs-fade{animation:hs-fade 1s ease-out var(--d,0ms) backwards}
          .hs-pop{animation:hs-pop .35s cubic-bezier(.2,.7,.2,1) backwards}
          .hs-ring{animation:hs-ring 2.4s ease-out 1.4s infinite}
          .hs-lift{transition:transform .35s cubic-bezier(.2,.7,.2,1),background-color .3s,color .3s,border-color .3s}
          .hs-lift:hover{transform:translateY(-3px)}
        }
      `}</style>
      <div ref={stageRef} style={stageStyle}>
        <section
          ref={stickyRef}
          style={stickyStyle}
          id="home"
          className="relative mx-auto flex w-full max-w-[120rem] flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-slate-500 to-slate-800 text-white min-h-[calc(100svh-0.75rem)] sm:min-h-[min(56rem,calc(100svh-1rem))] lg:h-[calc(100svh-1rem)] lg:rounded-[1.75rem]"
        >
          {/* Background photo/video + readability overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/30 to-slate-900/70 lg:bg-gradient-to-r lg:from-slate-900/60 lg:via-slate-900/15 lg:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 hidden h-1/3 bg-gradient-to-t from-slate-900/50 to-transparent lg:block" />
          <HeroBackground mode={scrubEnabled ? "scrub" : "poster"} getProgress={getProgress} />
          {/* Phones only: sits ABOVE the background so the headline, paragraph and bottom card stay readable */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 lg:hidden"
            style={{
              background:
                "linear-gradient(to bottom, rgba(15,23,42,.62) 0%, rgba(15,23,42,.45) 32%, rgba(15,23,42,.08) 52%, rgba(15,23,42,.35) 70%, rgba(15,23,42,.65) 100%)",
            }}
          />

          <div className="relative z-10 flex flex-1 flex-col px-4 pb-4 pt-4 sm:px-6 sm:pb-5 sm:pt-5 lg:px-8 lg:pb-6 lg:pt-6">
            {/* Header */}
            <header className="hs-drop relative flex items-center justify-between gap-3">
              <a href="#home" className={`flex items-center gap-2 text-lg font-semibold tracking-tight ${focus}`}>
                <ToothIcon />
                Dentora
              </a>

              {/* Desktop nav: the white pill slides to the active item */}
              <nav aria-label="Primary" className="relative hidden lg:block">
                <ul className="flex items-center gap-2">
                  {NAV.map((item) => {
                    const isActive = item.id === active;
                    return (
                      <li
                        key={item.id}
                        ref={(el) => {
                          itemRefs.current[item.id] = el;
                        }}
                        className="rounded-full border border-white/25 bg-white/15 transition-colors hover:bg-white/25"
                      >
                        <a
                          href={item.href}
                          onClick={() => handleNavClick(item.id)}
                          aria-current={isActive ? "true" : undefined}
                          className={`relative z-10 block rounded-full px-5 py-2 text-xs font-medium transition-colors duration-300 ${focus} ${isActive ? "text-slate-900" : "text-white"
                            }`}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 rounded-full bg-white ${animate
                    ? "transition-[left,width] duration-300 ease-out motion-reduce:transition-none"
                    : ""
                    }`}
                  style={{ left: pill.left, width: pill.width, opacity: pill.width ? 1 : 0 }}
                />
              </nav>

              <div className="flex items-center gap-2">
                <a
                  href="#contact"
                  data-book
                  className={`hs-lift rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-100 sm:px-5 sm:py-2.5 ${focus}`}
                >
                  Book a Visit
                </a>

                {/* Mobile / tablet menu button */}
                <button
                  type="button"
                  onClick={() => setMenuOpen((o) => !o)}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-menu"
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  className={`grid h-9 w-9 place-items-center rounded-full lg:hidden sm:h-10 sm:w-10 ${glass} ${focus}`}
                >
                  <MenuIcon open={menuOpen} />
                </button>
              </div>

              {/* Mobile / tablet menu panel */}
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
                          <a
                            href={item.href}
                            onClick={() => {
                              handleNavClick(item.id);
                              setMenuOpen(false);
                            }}
                            aria-current={isActive ? "true" : undefined}
                            className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${focus} ${isActive ? "bg-white text-slate-900" : "text-white hover:bg-white/15"
                              }`}
                          >
                            {item.label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              )}
            </header>

            {/* Headline block */}
            <div className="mt-12 sm:mt-16 lg:mt-[clamp(1.5rem,5vh,3.5rem)] lg:max-w-[42.5rem]">
              <h1 className="text-[clamp(2.1rem,8.5vw,4.25rem)] font-medium leading-[1.08] tracking-tight lg:text-[clamp(3rem,min(6vw,10vh),5rem)]">
                <span className="hs-rise block" style={{ "--d": "150ms" }}>Family-Friendly</span>
                <span className="hs-rise block sm:pl-12 md:pl-20" style={{ "--d": "280ms" }}>Dental Care</span>
              </h1>


              <p
                className="hs-para hs-rise mt-5 w-full max-w-[20.625rem] text-[0.8125rem] leading-relaxed text-white/95 [text-shadow:0_1px_10px_rgba(0,0,0,.4)] sm:mt-10 sm:max-w-[23.75rem] sm:text-sm"
                style={{ "--d": "420ms" }}
              >
                Permanent natural-looking solutions to replace missing teeth and
                restore confident healthy smiles.
              </p>

              <a
                href="#contact"
                data-book={treatment}
                style={{ "--d": "540ms" }}
                className={`hs-btn hs-rise hs-lift group mt-7 inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-sm font-semibold text-slate-900 shadow-lg shadow-black/10 transition-colors hover:bg-slate-100 sm:mt-8 sm:gap-4 sm:pl-6 ${focus}`}
              >
                <span className="whitespace-nowrap">Book an Appointment</span>

                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#2D7BFF] text-white transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none">
                  <ArrowIcon />
                </span>
              </a>

            </div>

            {/* Bottom area */}
            <div className="mt-auto flex flex-col gap-5 pt-10 sm:gap-6 sm:pt-12 lg:pt-[clamp(1.5rem,5vh,3rem)]">
              <div className="flex flex-col items-stretch justify-between gap-5 md:flex-row md:items-end md:gap-6">
                {/* Video card */}
                <a
                  href="https://youtu.be/cNDKfR-mQDY?si=EUCzobcWFREQ9hAQ"
                  style={{ "--d": "1500ms" }}
                  className={`hs-card hs-rise hs-lift group w-full max-w-[28rem] rounded-3xl p-3 md:w-[23rem] md:max-w-none md:shrink-0 ${glassReadable} ${focus}`}
                  aria-label="Watch how we restore healthy smiles"
                >
                  <div className="hs-thumb relative h-[9rem] overflow-hidden rounded-2xl bg-slate-600 md:h-[8.5rem]">
                    <SafeImage
                      src="/images/dental-video.jpg"
                      alt="dental video"
                      fill
                      sizes="(min-width: 768px) 368px, 448px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
                    />
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="hs-ring grid h-10 w-10 place-items-center rounded-full bg-white/80 text-slate-900 backdrop-blur transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                        <svg viewBox="0 0 24 24" className="h-4 w-4 translate-x-px" fill="currentColor" aria-hidden="true">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </span>
                  </div>
                  <div className="hs-text px-2.5 pb-2 pt-3.5">
                    <p className="text-base leading-snug text-white/90">
                      Restore natural healthy confident dental growth.
                    </p>
                    <div className="hs-meta mt-4 flex items-center justify-between text-sm text-white/80">
                      <span className="flex items-center gap-1">
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-amber-400" fill="currentColor" aria-hidden="true">
                          <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                        </svg>
                        4.8 Rating
                      </span>
                      <ArrowIcon className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </a>

                {/* Treatment chips: swipeable row on phones, wrapped group from md up */}
                <div
                  role="group"
                  aria-label="Treatments"
                  className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:mx-0 md:max-w-[26.25rem] md:flex-wrap md:justify-end md:overflow-visible md:p-0 [&::-webkit-scrollbar]:hidden"
                >
                  {TREATMENTS.map((t, i) => {
                    const active = t.name === treatment;

                    return (
                      <Link
                        key={t.name}
                        href={t.link}
                        style={{ "--d": `${750 + i * 70}ms` }}
                        className={`hs-rise hs-lift shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors ${focus} ${active ? "bg-white text-slate-900" : glassReadable
                          }`}
                      >
                        {t.name}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Footer bar */}
              <div className="hs-fade grid grid-cols-2 items-center gap-y-3 border-t border-white/25 pt-4 text-[0.6875rem] text-white/80 sm:grid-cols-3" style={{ "--d": "1000ms" }}>
                <span>Your Teeth Our Science</span>

                <div className="order-last col-span-2 flex items-center justify-center gap-3 sm:order-none sm:col-span-1">
                  <button type="button" onClick={prev} className={`rounded px-1 py-1 hover:text-white ${focus}`}>
                    Preview
                  </button>
                  <span aria-live="polite" className="text-white">
                    <span key={slide} className="hs-pop inline-block">{pad(slide)}</span>{" "}
                    <span className="text-white/60">/ {pad(TOTAL_SLIDES)}</span>
                  </span>
                  <button type="button" onClick={next} className={`rounded px-1 py-1 hover:text-white ${focus}`}>
                    Next
                  </button>
                </div>

                <a href="#services" className={`justify-self-end rounded py-1 hover:text-white ${focus}`}>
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