const base = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
};

export const ArrowRight = ({ className = "h-4 w-4" }) => (
    <svg {...base} className={className}>
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
);

export const ArrowLeft = ({ className = "h-4 w-4" }) => (
    <svg {...base} className={className}>
        <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
);

export const Star = ({ className = "h-3 w-3" }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
    </svg>
);

export const MicIcon = ({ className = "h-4 w-4" }) => (
    <svg {...base} className={className}>
        <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
);

export const VideoIcon = ({ className = "h-4 w-4" }) => (
    <svg {...base} className={className}>
        <rect x="3" y="7" width="12" height="10" rx="2" />
        <path d="m15 11 6-3v8l-6-3" />
    </svg>
);

export const PhoneEndIcon = ({ className = "h-4 w-4" }) => (
    <svg {...base} className={className}>
        <path d="M3 14c5-4 13-4 18 0l-2 3-3-1.5V13c-2-.8-6-.8-8 0v2.5L5 17z" />
    </svg>
);

export const MailIcon = ({ className = "h-4 w-4" }) => (
    <svg {...base} className={className}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
    </svg>
);

export const BookIcon = ({ className = "h-3 w-3" }) => (
    <svg {...base} className={className}>
        <path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z" />
    </svg>
);

export const Facebook = ({ className = "h-4 w-4" }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M14 8h2V5h-2.5C11.6 5 10.5 6.3 10.5 8.2V10H8v3h2.5v7h3v-7H16l.5-3h-3V8.4c0-.3.2-.4.5-.4z" />
    </svg>
);

export const Instagram = ({ className = "h-4 w-4" }) => (
    <svg {...base} className={className}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
);

export const XLogo = ({ className = "h-4 w-4" }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

export const YouTube = ({ className = "h-4 w-4" }) => (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M10 9l5 3-5 3z" fill="currentColor" />
    </svg>
);