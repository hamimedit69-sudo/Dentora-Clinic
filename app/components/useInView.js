"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Returns [ref, inView]. inView flips to true once when the element scrolls
 * into view, and stays true. It is true immediately for people who prefer
 * reduced motion, so nothing stays hidden or blurred for them.
 */
export default function useInView(threshold = 0.3) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce || typeof IntersectionObserver === "undefined") {
            setInView(true);
            return;
        }

        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    io.disconnect();
                }
            },
            { threshold }
        );
        io.observe(el);
        return () => io.disconnect();
    }, [threshold]);

    return [ref, inView];
}