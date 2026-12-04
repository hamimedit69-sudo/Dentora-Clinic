"use client";

import { useEffect, useRef, useState } from "react";
import SafeImage from "./SafeImage";
import { Reveal, ZoomIn } from "./Motion";
import { ArrowLeft, ArrowRight } from "./Icons";

// Placeholder wording and names. Replace with real patient feedback (with permission).
const ITEMS = [
    {
        quote:
            "We deliver personalized dental treatments with modern technology and gentle care ensuring healthy confident smiles for every patient.",
        name: "Savannah Nguyen",
        role: "Medical Assistant",
        photo: "/images/Warm Professional Portrait with Greenery.png",
    },
    {
        quote:
            "I used to dread checkups. The team explained every step, and my cleaning was over before I had time to worry.",
        name: "Marcus Reed",
        role: "Software Engineer",
        photo: "/images/Gemini_Generated_Image_ewk1mxewk1mxewk1.jpg",
    },
    {
        quote:
            "My kids ask when they can go back. Booking was simple, and the clinic always runs on time.",
        name: "Elena Petrova",
        role: "Primary School Teacher",
        photo: "/images/women.png",
    },
];

export default function Testimonials() {
    const [index, setIndex] = useState(0);
    // "out" = leaving, "pre" = waiting off-stage on the other side, "in" = showing
    const [phase, setPhase] = useState("in");
    const dirRef = useRef(1);
    const timer = useRef(null);

    useEffect(() => () => clearTimeout(timer.current), []);

    const go = (dir) => {
        clearTimeout(timer.current);
        dirRef.current = dir;
        setPhase("out");
        timer.current = setTimeout(() => {
            setIndex((i) => (i + dir + ITEMS.length) % ITEMS.length);
            setPhase("pre");
            timer.current = setTimeout(() => setPhase("in"), 40);
        }, 220);
    };

    const item = ITEMS[index];
    const fade = "transition-[opacity,filter,transform] duration-300 ease-out motion-reduce:transition-none";
    const show = phase === "in";
    const shift = (n) =>
        typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n;
    const fadeStyle = {
        opacity: show ? 1 : 0,
        filter: show ? "blur(0px)" : "blur(6px)",
        transform:
            phase === "out"
                ? `translateX(${shift(-dirRef.current * 24)}px)`
                : phase === "pre"
                    ? `translateX(${shift(dirRef.current * 24)}px)`
                    : "none",
        transition: phase === "pre" ? "none" : undefined,
    };
    const arrow =
        "grid h-9 w-11 place-items-center rounded-full transition-transform duration-200 hover:scale-105 active:scale-95 motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BA7C4]";

    return (
        <section id="testimonial" className="mx-auto w-full max-w-[120rem] scroll-mt-4 px-4 py-16 sm:px-8 sm:py-24">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
                <Reveal className="lg:col-span-3">
                    <p className="text-xs font-medium text-slate-500 sm:text-sm">Testimonial</p>
                    <div className="mt-6 flex items-end gap-3">
                        <div className="relative h-44 w-36 overflow-hidden rounded-2xl bg-slate-300">
                            <ZoomIn><SafeImage src="/images/women.png" fill sizes="144px" className="object-cover" /></ZoomIn>
                        </div>
                    </div>
                    <p className="mt-2 text-[0.6875rem] text-slate-500">Happy Patients</p>
                </Reveal>

                <div className="lg:col-span-7">
                    <div className={`flex gap-3 sm:gap-4 ${fade}`} style={fadeStyle} aria-live="polite">
                        <span aria-hidden="true" className="select-none text-5xl leading-none text-slate-300 sm:text-6xl">
                            “
                        </span>
                        <div>
                            <p className="max-w-[34ch] text-[clamp(1.2rem,2.3vw,1.85rem)] font-medium leading-snug tracking-tight text-slate-900">
                                {item.quote}
                            </p>
                            <p className="mt-8 text-sm font-semibold text-slate-900">{item.name}</p>
                            <p className="text-xs text-slate-500">{item.role}</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-end justify-between gap-6 lg:col-span-2 lg:h-72 lg:flex-col lg:items-end">
                    <div className={`relative h-28 w-24 overflow-hidden rounded-2xl bg-slate-300 sm:h-32 sm:w-28 ${fade}`} style={fadeStyle}>
                        <SafeImage key={item.photo} src={item.photo} fill sizes="112px" className="object-cover" />
                    </div>
                    <div className="flex gap-2">
                        <button type="button" aria-label="Previous testimonial" onClick={() => go(-1)} className={`${arrow} border border-slate-300 bg-white text-slate-700`}>
                            <ArrowLeft />
                        </button>
                        <button type="button" aria-label="Next testimonial" onClick={() => go(1)} className={`${arrow} bg-[#2BA7C4] text-white`}>
                            <ArrowRight />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}