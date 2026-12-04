"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Drives the hero video from scrolling.
 *
 * PINNED mode (hero fits on the screen, e.g. laptops and monitors):
 *   the page holds still from the first scroll while the video plays, then
 *   the page moves on once the video reaches its last frame.
 *   extraVh = how much scrolling the video gets, in screen heights.
 *   0.4 is about 3-4 mouse-wheel notches. Smaller = video plays faster.
 *
 * FREE mode (hero is taller than the screen, e.g. phones):
 *   nothing is pinned. The page scrolls normally and the video plays as the
 *   hero moves out of view. playRange = share of the hero that has to scroll
 *   away for the video to finish.
 *
 * Scrubbing turns off (still photo only) when:
 *   - the person prefers reduced motion (respectReducedMotion, on by default)
 *   - Data Saver is on AND respectSaveData is true (off by default, because
 *     many phones have Data Saver on all the time and would never see the video)
 */
export default function useScrollStage({
    extraVh = 1.5,
    playRange = 0.6,
    respectReducedMotion = true,
    respectSaveData = false,
} = {}) {
    const stageRef = useRef(null); // tall wrapper that creates the scroll distance
    const stickyRef = useRef(null); // the hero itself
    const layoutRef = useRef({ pinned: false, top: 8, extra: 0 });
    const [enabled, setEnabled] = useState(false);
    const [layout, setLayout] = useState({ pinned: false, stageHeight: 0, top: 8 });

    // Decide whether scrubbing is allowed, and keep it in sync if the
    // reduced-motion setting changes while the page is open.
    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => {
            const reduce = respectReducedMotion && mq.matches;
            const saveData =
                respectSaveData && !!(navigator.connection && navigator.connection.saveData);
            setEnabled(!reduce && !saveData);
        };
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, [respectReducedMotion, respectSaveData]);

    useEffect(() => {
        const el = stickyRef.current;
        if (!enabled || !el) return;

        const measure = () => {
            const vh = window.innerHeight;
            const h = el.offsetHeight;
            const pinned = h <= vh - 4; // pin only if the whole hero fits on screen
            const extra = pinned ? Math.round(vh * extraVh) : 0;
            layoutRef.current = { pinned, top: 8, extra };
            setLayout({ pinned, stageHeight: pinned ? h + extra : 0, top: 8 });
        };

        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        window.addEventListener("resize", measure);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, [enabled, extraVh]);

    const getProgress = useCallback(() => {
        const { pinned, top, extra } = layoutRef.current;
        if (pinned) {
            const stage = stageRef.current;
            if (!stage || !extra) return 0;
            const rect = stage.getBoundingClientRect();
            return Math.min(1, Math.max(0, (top - rect.top) / extra));
        }
        const hero = stickyRef.current;
        if (!hero) return 0;
        const rect = hero.getBoundingClientRect();
        const range = Math.max(1, rect.height * playRange);
        return Math.min(1, Math.max(0, -rect.top / range));
    }, [playRange]);

    return {
        enabled,
        stageRef,
        stickyRef,
        getProgress,
        stageStyle: enabled && layout.pinned && layout.stageHeight ? { height: layout.stageHeight } : undefined,
        stickyStyle: enabled && layout.pinned ? { position: "sticky", top: layout.top } : undefined,
    };
}