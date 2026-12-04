"use client";

import { useEffect, useState } from "react";
import useInView from "./useInView";

/** Words go from blurred and faint to sharp, left to right. */
export function BlurWords({ text, className = "" }) {
    const [ref, inView] = useInView(0.35);
    const words = text.split(" ");
    return (
        <p ref={ref} className={className} aria-label={text}>
            {words.map((word, i) => (
                <span key={i} aria-hidden="true">
                    {i > 0 && " "}
                    <span
                        className="inline-block transition-[opacity,filter] duration-700 ease-out motion-reduce:transition-none"
                        style={{
                            opacity: inView ? 1 : 0.15,
                            filter: inView ? "blur(0px)" : "blur(8px)",
                            transitionDelay: `${i * 45}ms`,
                        }}
                    >
                        {word}
                    </span>
                </span>
            ))}
        </p>
    );
}

const HIDDEN = {
    up: "translateY(16px)",
    down: "translateY(-16px)",
    left: "translateX(-28px)",
    right: "translateX(28px)",
    scale: "scale(0.94)",
    rise: "translateY(70%)",
};

/**
 * Sharpens and lifts a block into place when it scrolls into view.
 * from: "up" (default) | "down" | "left" | "right" | "scale" | "rise"
 * blur={false} skips the blur (used for big text).
 */
export function Reveal({ children, delay = 0, className = "", from = "up", blur = true }) {
    const [ref, inView] = useInView(0.2);
    return (
        <div
            ref={ref}
            className={`transition-[opacity,transform,filter] duration-700 ease-out motion-reduce:transition-none ${className}`}
            style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : HIDDEN[from] || HIDDEN.up,
                filter: blur ? (inView ? "blur(0px)" : "blur(6px)") : undefined,
                transitionDelay: `${delay}ms`,
            }}
        >
            {children}
        </div>
    );
}

/**
 * Image settles from slightly zoomed-in to normal size as it scrolls into view.
 * Put it inside a relatively-positioned, overflow-hidden box and wrap the image:
 *   <ZoomIn><SafeImage fill ... /></ZoomIn>
 */
export function ZoomIn({ children, className = "absolute inset-0", delay = 0 }) {
    const [ref, inView] = useInView(0.15);
    return (
        <div
            ref={ref}
            className={`${className} transition-transform duration-[1400ms] ease-out motion-reduce:transition-none`}
            style={{ transform: inView ? "scale(1)" : "scale(1.12)", transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}

/** Counts up from 0 when it scrolls into view. */
export function CountUp({ to, decimals = 0, suffix = "", duration = 1400 }) {
    const [ref, inView] = useInView(0.5);
    const [value, setValue] = useState(0);

    useEffect(() => {
        if (!inView) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setValue(to);
            return;
        }
        let raf;
        let start;
        const tick = (t) => {
            if (start === undefined) start = t;
            const p = Math.min((t - start) / duration, 1);
            setValue(to * (1 - Math.pow(1 - p, 3))); // ease-out
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [inView, to, duration]);

    return (
        <span ref={ref}>
            {value.toFixed(decimals)}
            {suffix}
        </span>
    );
}


/** Row of small bars that fill in one after another, like a progress meter. */
export function SegmentBar({ value = 60, count = 24, className = "" }) {
    const [ref, inView] = useInView(0.5);
    const filled = Math.round((value / 100) * count);
    return (
        <div ref={ref} role="img" aria-label={`${value}% complete`} className={`flex items-end gap-[3px] ${className}`}>
            {Array.from({ length: count }, (_, i) => (
                <span
                    key={i}
                    className="h-5 flex-1 rounded-[2px] transition-colors duration-500 motion-reduce:transition-none"
                    style={{
                        backgroundColor: inView && i < filled ? "#2BA7C4" : "#E2E8F0",
                        transitionDelay: `${i * 30}ms`,
                    }}
                />
            ))}
        </div>
    );
}