"use client";

import { useEffect, useRef, useState } from "react";
import SafeImage from "./SafeImage";
import Avatar from "./Avatar";
import useInView from "./useInView";
import { Reveal, CountUp, ZoomIn } from "./Motion";
import { ArrowLeft, ArrowRight } from "./Icons";

const BARS = [
    { month: "Mar", height: 55, light: false },
    { month: "Apr", height: 100, light: true },
    { month: "May", height: 72, light: false },
];

/** Three pill-shaped bars that grow up from the bottom when seen. */
function MiniChart() {
    const [ref, inView] = useInView(0.5);
    return (
        <div ref={ref} className="flex h-28 items-end gap-3">
            {BARS.map((b, i) => (
                <div key={b.month} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                    <div className="flex w-full flex-1 items-end justify-center">
                        <div
                            className={`w-full max-w-7 rounded-full transition-[height] duration-1000 ease-out motion-reduce:transition-none ${b.light ? "bg-[#7FD6EA]" : "bg-[#2BA7C4]"
                                }`}
                            style={{ height: inView ? `${b.height}%` : "8%", transitionDelay: `${i * 120}ms` }}
                        />
                    </div>
                    <span className="text-[0.625rem] text-slate-500">{b.month}</span>
                </div>
            ))}
        </div>
    );
}

const CARD = "group relative h-[20rem] max-w-[85vw] shrink-0 snap-start overflow-hidden rounded-3xl";

export default function WhyChoose() {
    const trackRef = useRef(null);
    const [edge, setEdge] = useState({ start: true, end: false });

    const update = () => {
        const el = trackRef.current;
        if (!el) return;
        setEdge({
            start: el.scrollLeft <= 4,
            end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
        });
    };

    useEffect(() => {
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, []);

    const scrollByCards = (dir) => {
        const el = trackRef.current;
        if (!el) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: reduce ? "auto" : "smooth" });
    };

    const arrow =
        "grid h-9 w-12 place-items-center rounded-full transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BA7C4] disabled:cursor-not-allowed disabled:opacity-40";

    return (
        <section id="why-choose" className="mx-auto w-full max-w-[120rem] px-4 py-16 sm:px-8 sm:py-24">
            <div className="flex items-end justify-between gap-6">
                <Reveal>
                    <h2 className="text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.15] tracking-tight text-slate-900">
                        Why Choose <br className="hidden sm:block" />
                        Precision Dental?
                    </h2>
                </Reveal>
                <div className="flex gap-2">
                    <button
                        type="button"
                        aria-label="Previous"
                        disabled={edge.start}
                        onClick={() => scrollByCards(-1)}
                        className={`${arrow} border border-slate-300 bg-white text-slate-700`}
                    >
                        <ArrowLeft />
                    </button>
                    <button
                        type="button"
                        aria-label="Next"
                        disabled={edge.end}
                        onClick={() => scrollByCards(1)}
                        className={`${arrow} bg-[#2BA7C4] text-white`}
                    >
                        <ArrowRight />
                    </button>
                </div>
            </div>

            <div
                ref={trackRef}
                onScroll={update}
                className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-px-4 px-4 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
            >
                {/* 1. Photo card */}
                <Reveal className="shrink-0 snap-start">
                    <div className={`${CARD} w-[15rem] bg-gradient-to-b from-slate-300 to-slate-500`}>
                        <ZoomIn><SafeImage src="/images/Gemini_Generated_Image_xud1ycxud1ycxud1.jpg" fill sizes="240px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none" /></ZoomIn>
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/70 to-transparent p-4 pt-16">
                            <p className="text-base font-medium text-white">Complete Oral Care</p>
                            <p className="mt-0.5 text-xs text-white/75">Cleanings, checkups and X-rays</p>
                        </div>
                    </div>
                </Reveal>

                {/* 2. Rewards card */}
                <Reveal delay={100} className="shrink-0 snap-start">
                    <div className={`${CARD} flex w-[16.5rem] flex-col justify-between bg-[#2BA7C4] p-5 text-white`}>
                        <div className="flex items-center gap-2 text-[0.6875rem]">
                            <span className="flex -space-x-2">
                                <Avatar src="/images/Gemini_Generated_Image_ab14lrab14lrab14.jpg" name="A" className="h-6 w-6 ring-2 ring-[#2BA7C4]" />
                                <Avatar src="/images/women.png" name="B" className="h-6 w-6 ring-2 ring-[#2BA7C4]" />
                                <Avatar src="/images/Warm Professional Portrait with Greenery.png" name="C" className="h-6 w-6 ring-2 ring-[#2BA7C4]" />
                            </span>
                            5.0K+ join the smiles
                        </div>
                        <div>
                            <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-[0.6875rem] font-medium">
                                Rewards
                            </span>
                            <p className="mt-4 text-lg font-medium leading-snug">
                                Maintain your preventive care streak and{" "}
                                <span className="text-white/70">earn exclusive whitening and cosmetic rewards.</span>
                            </p>
                        </div>
                    </div>
                </Reveal>
                {/* 3. Big video */}
                <Reveal delay={200} className="shrink-0 snap-start">
                    <div className={`${CARD} w-[22rem] bg-gradient-to-br from-slate-200 to-slate-400`}>
                        <ZoomIn>
                            <video
                                autoPlay
                                muted
                                playsInline
                                preload="auto"
                                poster="/images/Gemini_Generated_Image_d13q83d13q83d13q.jpg"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
                            >
                                <source src="/videos/patient-video.mp4" type="video/mp4" />
                            </video>
                        </ZoomIn>
                    </div>
                </Reveal>
                {/* 4. Stat + chart */}
                <Reveal delay={300} className="shrink-0 snap-start">
                    <div className={`${CARD} flex w-[14rem] flex-col justify-between border border-slate-200 bg-white p-5`}>
                        <div>
                            <p className="text-5xl font-semibold tracking-tight text-slate-900">
                                <CountUp to={98} suffix="%" />
                            </p>
                            <p className="mt-1 max-w-[10rem] text-xs leading-snug text-slate-500">
                                Reliable Oral Health Diagnostics
                            </p>
                        </div>
                        <MiniChart />
                    </div>
                </Reveal>

                {/* 5 & 6. Extra reasons so the arrows have somewhere to go */}
                {/* Card 1 - Same-Day Appointments */}
                <Reveal className="shrink-0 snap-start">
                    <div className={`${CARD} relative flex w-[16rem] flex-col justify-end overflow-hidden`}>
                        <img
                            src="/images/Gemini_Generated_Image_bhmnsqbhmnsqbhmn.jpg"
                            alt="Dentist treating a patient"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                        <div className="relative z-10 p-5">
                            <p className="text-lg font-medium text-white">
                                Same-Day Appointments
                            </p>
                            <p className="mt-2 text-xs leading-relaxed text-white/80">
                                Sudden pain or a chipped tooth? We keep slots open every day for urgent visits.
                            </p>
                        </div>
                    </div>
                </Reveal>

                {/* Card 2 - Kid-Friendly Care */}
                <Reveal className="shrink-0 snap-start">
                    <div className={`${CARD} relative flex w-[16rem] flex-col justify-end overflow-hidden`}>
                        <img
                            src="/images/Gemini_Generated_Image_jsq2qfjsq2qfjsq2.jpg"
                            alt="Child receiving gentle dental care"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                        <div className="relative z-10 p-5">
                            <p className="text-lg font-medium text-white">
                                Kid-Friendly Care
                            </p>
                            <p className="mt-2 text-xs leading-relaxed text-white/80">
                                Gentle, unhurried visits that help children feel calm and confident in the chair.
                            </p>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}