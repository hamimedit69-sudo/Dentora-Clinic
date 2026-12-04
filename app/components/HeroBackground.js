"use client";

import { useEffect, useRef, useState } from "react";
import SafeImage from "./SafeImage";

const POSITION = "object-[62%_center] lg:object-[70%_center]";

export default function HeroBackground({
    poster = "/images/cover.png",
    webm = "/videos/hero1.webm",
    mode = "poster",
    getProgress,
    zoom = 1.2,
}) {
    const videoRef = useRef(null);
    const [ready, setReady] = useState(false);
    const [failed, setFailed] = useState(false);
    const scrub = mode === "scrub" && typeof getProgress === "function" && !failed;

    useEffect(() => {
        const v = videoRef.current;
        if (!scrub || !v) return;
        if (v.readyState >= 2) setReady(true);
    }, [scrub]);

    useEffect(() => {
        const v = videoRef.current;
        if (!scrub || !v) return;
        v.muted = true;

        let raf = 0;
        let current = null; 

        const tick = () => {
            raf = 0;
            const duration = v.duration;
            if (!duration || !isFinite(duration)) return;
            const target = getProgress() * duration;
            if (current === null) current = target;
            current += (target - current) * 0.2; // ease toward the target for smooth motion
            if (Math.abs(target - current) < 0.01) current = target;
            if (!v.seeking && Math.abs(v.currentTime - current) > 0.01) {
                v.currentTime = current;
            }
            if (current !== target) raf = requestAnimationFrame(tick);
        };
        const kick = () => {
            if (!raf) raf = requestAnimationFrame(tick);
        };

     
        const prime = () => {
            v.play().then(() => v.pause()).catch(() => { });
            kick();
        };
        if (v.readyState >= 1) prime();
        else v.addEventListener("loadedmetadata", prime, { once: true });

        window.addEventListener("scroll", kick, { passive: true });
        window.addEventListener("resize", kick);
        return () => {
            window.removeEventListener("scroll", kick);
            window.removeEventListener("resize", kick);
            v.removeEventListener("loadedmetadata", prime);
            if (raf) cancelAnimationFrame(raf);
        };
    }, [scrub, getProgress]);

    return (
        <div className="absolute inset-0" style={{ transform: `scale(${zoom})` }}>
            <SafeImage
                src={poster}
                alt=""
                fill
                priority
                sizes="100vw"
                className={`object-cover ${POSITION}`}
            />
            {scrub && (
                <video
                    ref={videoRef}
                    src={webm}
                    className={`absolute inset-0 h-full w-full object-cover ${POSITION} transition-opacity duration-700 motion-reduce:transition-none ${ready ? "opacity-100" : "opacity-0"
                        }`}
                    muted
                    playsInline
                    preload="auto"
                    disablePictureInPicture
                    disableRemotePlayback
                    aria-hidden="true"
                    tabIndex={-1}
                    onLoadedData={() => setReady(true)}
                    onCanPlay={() => setReady(true)}
                    onError={() => {
                        console.warn("[HeroBackground] Could not load or decode", webm);
                        setFailed(true);
                    }}
                />
            )}
        </div>
    );
}