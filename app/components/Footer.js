"use client";

import { useState, useEffect } from "react";
import { Reveal } from "./Motion";
import {
    MailIcon,
    Facebook,
    Instagram,
    XLogo,
    YouTube,
} from "./Icons";

const COLUMNS = [
    {
        title: "Company",
        links: [
            ["Home", "#home"],
            ["Services", "#services"],
            ["About Us", "#about"],
            ["Dentist", "#services"],
        ],
    },
    {
        title: "Resources",
        links: [
            ["Contact Us", "#contact"],
            ["Blog", "#insights"],
            ["Faq", "#"],
            ["404 Error", "#"],
        ],
    },
    {
        title: "Legal",
        links: [
            ["Privacy Policy", "#"],
            ["Terms and Conditions", "#"],
            ["License", "#"],
            ["Instruction", "#"],
        ],
    },
];

const SOCIAL = [
    { label: "Facebook", Icon: Facebook, href: "https://www.facebook.com/profile.php?id=61577748670853" },
    { label: "Instagram", Icon: Instagram, href: "https://www.instagram.com/hamim_khan72/" },
    { label: "X", Icon: XLogo, href: "https://x.com/hamim07087" },
    { label: "YouTube", Icon: YouTube, href: "#" },
];

const linkCls =
    "inline-block py-1 text-xs text-slate-600 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BA7C4]";

export default function Footer() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState("idle");

    // Keep the initial year identical during server and client rendering.
    const [currentYear, setCurrentYear] = useState("2026");

    useEffect(() => {
        setCurrentYear(String(new Date().getFullYear()));
    }, []);

    const onSubmit = async (e) => {
        e.preventDefault();
        if (status === "sending") return;

        if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
            setStatus("invalid");
            return;
        }

        setStatus("sending");
        try {
            const res = await fetch("/api/newsletter", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: email.trim() }),
            });
            if (!res.ok) throw new Error("subscribe failed");
            setStatus("done");
            setEmail("");
        } catch {
            setStatus("error");
        }
    };

    return (
        <footer
            id="contact"
            className="mx-auto w-full max-w-[120rem] scroll-mt-4 px-4 pt-16 sm:px-8 sm:pt-24"
        >
            {/* Newsletter Section */}
            <div className="grid gap-10 md:grid-cols-2 md:gap-16">
                <Reveal>
                    <h2 className="text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.15] tracking-tight text-slate-900">
                        Your Smile Matters <br className="hidden sm:block" />
                        Connect With Us Today
                    </h2>
                </Reveal>

                <Reveal delay={120}>
                    <p className="max-w-[30rem] text-xs leading-relaxed text-slate-600">
                        Join our newsletter to receive the latest oral health tips,
                        special offers and clinic updates.
                    </p>

                    <form
                        onSubmit={onSubmit}
                        noValidate
                        className="mt-4 flex max-w-[30rem] items-center gap-2 rounded-full bg-slate-200/70 p-1.5 pl-4"
                    >
                        <MailIcon className="h-4 w-4 shrink-0 text-slate-500" />

                        <label htmlFor="newsletter-email" className="sr-only">
                            Your email address
                        </label>

                        <input
                            id="newsletter-email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                if (status !== "idle") setStatus("idle");
                            }}
                            placeholder="Your Email Address"
                            className="min-w-0 flex-1 bg-transparent text-base text-slate-900 sm:text-xs placeholder:text-slate-500 focus:outline-none"
                        />

                        <button
                            type="submit"
                            disabled={status === "sending"}
                            className="rounded-full bg-[#2BA7C4] px-4 py-2.5 text-xs font-semibold sm:px-5 text-white transition-colors hover:bg-[#2398b3] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BA7C4]"
                        >
                            Subscribe
                        </button>
                    </form>

                    <p
                        role="status"
                        className="mt-2 min-h-4 text-xs text-slate-600"
                    >
                        {status === "invalid" &&
                            "Enter a valid email address, like name@example.com."}

                        {status === "done" &&
                            "Thanks! You're on the list."}

                        {status === "error" &&
                            "Could not subscribe right now. Please try again."}
                    </p>
                </Reveal>
            </div>

            {/* Footer Links and Contact */}
            <div className="mt-14 grid gap-10 sm:mt-20 md:grid-cols-2 md:gap-16">
                <nav
                    aria-label="Footer"
                    className="grid grid-cols-2 gap-8 sm:grid-cols-3"
                >
                    {COLUMNS.map((col) => (
                        <div key={col.title}>
                            <p className="text-[0.625rem] font-medium uppercase tracking-wider text-slate-400">
                                {col.title}
                            </p>

                            <ul className="mt-3 space-y-0.5">
                                {col.links.map(([label, href]) => (
                                    <li key={label}>
                                        <a href={href} className={linkCls}>
                                            {label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>

                {/* Contact Information */}
                <div>
                    <p className="text-[0.625rem] font-medium uppercase tracking-wider text-slate-400">
                        We'd love to help you with ease
                    </p>

                    <a
                        href="mailto:aousafhamim46@gmail.com"
                        className="mt-3 inline-block text-base font-medium text-slate-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BA7C4]"
                    >
                        aousafhamim46@gmail.com
                    </a>

                    <p className="mt-6 text-xs text-slate-500">
                        Follow Us
                    </p>

                    <ul className="mt-3 flex gap-2">
                        {SOCIAL.map(({ label, Icon, href }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    aria-label={label}
                                    className="grid h-10 w-10 place-items-center rounded-full border border-slate-300 sm:h-8 sm:w-8 text-slate-700 transition-colors hover:bg-slate-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BA7C4]"
                                >
                                    <Icon className="h-3.5 w-3.5" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Oversized Brand Name */}
            <div
                aria-hidden="true"
                className="pointer-events-none mt-10 select-none overflow-hidden text-center"
            >
                <p className="-mb-[0.2em] text-[clamp(5rem,24vw,26rem)] font-semibold leading-[0.85] tracking-tighter text-slate-900/[0.06]">
                    Dentora
                </p>
            </div>

            {/* Copyright */}
            <div className="flex flex-col items-center justify-between gap-2 border-t border-slate-300/70 py-5 text-[0.6875rem] text-slate-500 sm:flex-row">
                <span>
                    &copy; {currentYear} All Rights Reserved
                </span>

                <a href="#" className="hover:text-slate-900">
                    Terms &amp; Conditions
                </a>

                <a href="#" className="hover:text-slate-900">
                    Privacy &amp; Policy
                </a>
            </div>
        </footer>
    );
}