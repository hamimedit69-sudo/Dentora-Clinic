import SafeImage from "./SafeImage";

/** Round photo. Shows the person's initial until the photo file exists. */
export default function Avatar({ src, name = "", className = "h-7 w-7" }) {
    return (
        <span
            className={`relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-slate-300 text-[0.625rem] font-semibold text-slate-600 ${className}`}
        >
            {name.charAt(0)}
            {src && <SafeImage src={src} fill sizes="48px" className="object-cover" />}
        </span>
    );
}